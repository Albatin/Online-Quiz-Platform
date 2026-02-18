const express = require("express");
const { auth } = require("../middleware/auth");
const { authRole } = require("../middleware/authRole");
const resultController = require("../controllers/result.controller");

const resultRoute = express.Router();

resultRoute.post(
  "/quiz/:quizId",
  auth,
  authRole(["student"]),
  resultController.submitResult,
);
resultRoute.get(
  "/me",
  auth,
  authRole(["student"]),
  resultController.getMyResults,
);
resultRoute.get(
  "/quiz/:quizId",
  auth,
  authRole(["teacher"]),
  resultController.getResultsByQuiz,
);

module.exports = resultRoute;
