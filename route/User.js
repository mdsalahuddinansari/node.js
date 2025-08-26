const express = require("express")
const { createUser, getUser, getOneUser, deleteUser, updateUser } = require("../controller/User")
const router = express.Router()
router.post("/user",createUser)
router.get("/user",getUser)
router.get("/user",getOneUser)
router.delete("/user",deleteUser)
router.patch("/user",updateUser)

exports.router = router