
import express from "express";
import bookController from "../controller/BookController.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.get("/", bookController.getAllBooks);

router.get("/add", bookController.getAddBook);

router.post("/add", upload.fields([
  { name: "coverImage", maxCount: 1 },
  { name: "galleryImages", maxCount: 10 }
]), bookController.addBook);

router.get("/edit/:id", bookController.getEditBook);

router.post(
  "/edit/:id",
  upload.single("coverImage"),
  bookController.updateBook
);

router.post("/delete/:id", bookController.deleteBook);

export default router;
