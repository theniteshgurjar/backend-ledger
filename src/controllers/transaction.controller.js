const transactionModel = require("../models/transcation.model");
const ledgerModel = require("../models/ledger.model");
const emailService = require("../services/email.services");
const accountModel = require("../models/account.model");
const mongoose = require("mongoose");

/**
 * * - Create a new transaction
 * THE 10 STEP TRANSFER FLOW
 * 1. Validate result
 * 2.Validate idempotency key
 * 3. Check account status
 * 4. Derive sender balance from ledger
 * 5.Create transaction (PENDING)
 * 6. Create DEBIT ledger entry
 * 7. create CREDIT ledger entry
 * 8. Mark transaction COMPLETED
 * 9. commit MONGODB session
 * 10. send email notification
 */

async function createTransaction(req, res) {
  /**
   * 1. validate request
   */

  const { fromAccount, toAccount, amount, idempotencyKey } = req.body;

  if (!fromAccount || !toAccount || !amount || !idempotencyKey) {
    return res.status(400).json({
      message: "FromAccount, ToAccount, Amount, Idempotency Key are required",
    });
  }

  const fromUserAccount = await accountModel.findOne({
    _id: fromAccount,
    user: req.user._id,
  });

  if (!fromUserAccount) {
    return res.status(403).json({
      message: "You are not authorized to access this account",
    });
  }

  const toUserAccount = await accountModel.findOne({
    _id: toAccount,
  });

  if (!fromUserAccount || !toUserAccount) {
    return res.status(400).json({
      message: "Invalid fromAccount ot toAccount",
    });
  }

  /**
   * 2. validte idempotency key
   */

  const isTransactionAlreadyExists = await transactionModel.findOne({
    idempotencyKey: idempotencyKey,
  });

  if (isTransactionAlreadyExists) {
    if (isTransactionAlreadyExists.status === "COMPLETED") {
      return res.status(200).json({
        message: "Transaction already proceeded",
        transactio: isTransactionAlreadyExists,
      });
    }

    if (isTransactionAlreadyExists.status === "PENDING") {
      return res.status(200).json({
        message: "Transaction is still processing",
      });
    }

    if (isTransactionAlreadyExists.status === "FAILED") {
      return res.status(500).json({
        message: "Transaction is failed, please try again",
      });
    }
    if (isTransactionAlreadyExists.status === "REVERSED") {
      return res.status(500).json({
        message: "Transaction was reversed, please try again",
      });
    }
  }

  /**
   * 3. Check Account Status
   */

  if (
    fromUserAccount.status !== "ACTIVE" ||
    toUserAccount.status !== "ACTIVE"
  ) {
    return res.status(400).json({
      message: "Account must be ACTIVE to process transaction ",
    });
  }

  /**
   * 4. Dreive sender balance from ledger
   */

  const balance = await fromUserAccount.getBalance();

  if (balance < amount) {
    return res.status(400).json({
      message: `Insufficient Balance. current balance is ${balance}. requested amount is ${amount}`,
    });
  }

  /**
   * 5. Create transaction
   */

  const session = await mongoose.startSession();

  let transaction;

  try {
    session.startTransaction();

    [transaction] = await transactionModel.create(
      [
        {
          fromAccount,
          toAccount,
          amount,
          idempotencyKey,
          status: "PENDING",
        },
      ],
      { session },
    );

    /**
     * 6. Create DEBIT ledger entry
     */

    await ledgerModel.create(
      [
        {
          account: fromAccount,
          amount,
          transaction: transaction._id,
          type: "DEBIT",
        },
      ],
      { session },
    );

   
    console.log("DEBIT entry created");

     // delay simulation
     // await new Promise(resolve => setTimeout(resolve, 15000));

    console.log("Creating CREDIT entry");

    /**
     * 7. Create CREDIT ledger entry
     */

    await ledgerModel.create(
      [
        {
          account: toAccount,
          amount,
          transaction: transaction._id,
          type: "CREDIT",
        },
      ],
      { session },
    );

    /**
     * 8. Mark transaction COMPLETED
     */

    transaction.status = "COMPLETED";

    await transaction.save({ session });

    /**
     * 9. Commit MongoDB transaction
     */

    await session.commitTransaction();
  } catch (err) {
    if (session.inTransaction()) {
      await session.abortTransaction();
    }

    console.error(err);

    return res.status(500).json({
      message: "Transaction is pending, please try again later",
    });
  } finally {
    await session.endSession();
  }

  /**
   * 10. Send email notification
   */

  try {
    await emailService.sendTransactionEmail(
      req.user.email,
      req.user.name,
      amount,
      toAccount,
    );
  } catch (err) {
    console.error("Email sending failed:", err);
  }

  return res.status(201).json({
    message: "Transaction completed successfully",
    transaction,
  });
}

async function createInitalFundsTransaction(req, res) {
  const { toAccount, amount, idempotencyKey } = req.body;

  if (!toAccount || !amount || !idempotencyKey) {
    return res.status(400).json({
      message: "ToAccount, Amount, Idempotency Key are required",
    });
  }

  const toUserAccount = await accountModel.findOne({
    _id: toAccount,
  });

  if (!toUserAccount) {
    return res.status(400).json({
      message: "Invalid toAccount",
    });
  }

  const fromUserAccount = await accountModel.findOne({
    user: req.user._id,
  });

  if (!fromUserAccount) {
    return res.status(400).json({
      message: "System user account not found",
    });
  }

  const session = await mongoose.startSession();

  session.startTransaction();

  const [transaction] = await transactionModel.create(
    [
      {
        fromAccount: fromUserAccount._id,
        toAccount,
        amount,
        idempotencyKey,
        status: "PENDING",
      },
    ],
    { session },
  );

  const [debitLedgerEntry] = await ledgerModel.create(
    [
      {
        account: fromUserAccount._id,
        amount: amount,
        transaction: transaction._id,
        type: "DEBIT",
      },
    ],
    { session },
  );

  const [creditLedgerEntry] = await ledgerModel.create(
    [
      {
        account: toAccount,
        amount: amount,
        transaction: transaction._id,
        type: "CREDIT",
      },
    ],
    { session },
  );

  transaction.status = "COMPLETED";

  await transaction.save({ session });

  await session.commitTransaction();
  session.endSession();

  return res.status(201).json({
    message: "initial fund transaction completed successfully",
    transaction,
  });
}

module.exports = {
  createTransaction,
  createInitalFundsTransaction,
};
