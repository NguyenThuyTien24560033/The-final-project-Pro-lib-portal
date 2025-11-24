import express from "express";
import { borrowBook, returnBook, getAllLoans, getLoansByUser} from "../controllers/loanControllers.js";
import User from "../models/userModels.js";

const router = express.Router();

router.post("/borrow", borrowBook);
router.put("/:id/return", returnBook);
router.get("/", getAllLoans);
router.get("/user/:userId", getLoansByUser);

export default router;
