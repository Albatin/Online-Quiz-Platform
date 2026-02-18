const express = require("express");
const quizController = require("../controllers/quiz.controller");
const { auth } = require("../middleware/auth");
const { authRole } = require("../middleware/authRole");

const quizRoute = express.Router();

quizRoute.get("/", auth, quizController.getAllQuizzes);
quizRoute.get("/:id", auth, quizController.getQuizById);

quizRoute.post(
  "/create",
  auth,
  authRole(["teacher"]),
  quizController.createQuiz,
);
quizRoute.put("/:id", auth, authRole(["teacher"]), quizController.updateQuiz);
quizRoute.delete(
  "/:id",
  auth,
  authRole(["teacher"]),
  quizController.deleteQuiz,
);

module.exports = quizRoute;
