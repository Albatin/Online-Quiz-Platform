const express = require("express");
const questionController = require("../controllers/question.controller");
const { auth } = require("../middleware/auth");
const { authRole } = require("../middleware/authRole");

const questionRoute = express.Router();

questionRoute.post(
  "/quiz/:quizId",
  auth,
  authRole(["teacher"]),
  questionController.createQuestion,
);
questionRoute.get("/quiz/:quizId", auth, questionController.getQuestionsByQuiz);
questionRoute.put(
  "/:id",
  auth,
  authRole(["teacher"]),
  questionController.updateQuestion,
);
questionRoute.delete(
  "/:id",
  auth,
  authRole(["teacher"]),
  questionController.deleteQuestion,
);

module.exports = questionRoute;
