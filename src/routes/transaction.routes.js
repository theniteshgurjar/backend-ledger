const {Router} = require("express")
const authMiddleware = require("../middleware/auth.middleware")
const transcationController = require("../controllers/transaction.controller")

const transactionRoutes = Router();

transactionRoutes.post("/", authMiddleware.authMiddleware, transcationController.createTransaction )


/**
 * - POST /api/transactions/system/intial-funds
 * - create initial funds transaction for system user
 */


transactionRoutes.post("/system/initial-funds", authMiddleware.authSystemUserMiddleware, transcationController.createInitalFundsTransaction)







module.exports = transactionRoutes