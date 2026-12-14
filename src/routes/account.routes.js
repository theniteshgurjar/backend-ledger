const express = require("express")
const authMiddleware = require("../middleware/auth.middleware")
const accountController = require("../controllers/account.controller")

const router = express.Router()


router.post("/", authMiddleware.authMiddleware, accountController.createAccountController)

/**
 * - GET /api/accounts
 *  - get all the accounts of the logged in users
 *  - protected routes
 */

    router.get("/", authMiddleware.authMiddleware, accountController.getUserAccountController)

    /**
     *  - GET /api/accounts/balance/:accountId
     */

    router.get("/balance/:accountId", authMiddleware.authMiddleware, accountController.getAccountBalanceController)


module.exports = router