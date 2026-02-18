const Question = require("../models/Question");
const Quiz = require("../models/Quiz");
const userService = require("./user.service");

const createQuestion = async (userId, quizId, questionData) => {
  const user = await userService.findUserById(userId);
  if (!user) {
    throw new Error("User not found!");
  }

  const quiz = await Quiz.findById(quizId);
  if (!quiz) {
    throw new Error("Quiz not found!");
  }

  const newQuestion = new Question({
    quiz: quizId,
    question: questionData.question,
    options: questionData.options,
    correctAnswers: questionData.correctAnswers,
    createdBy: userId,
  });

  await newQuestion.save();

  const populatedQuestion = await Question.findById(newQuestion._id).populate(
    "createdBy",
    "username email role",
  );

  return populatedQuestion;
};

const getQuestionsByQuiz = async (quizId) => {
  const quiz = await Quiz.findById(quizId);

  if (!quiz) {
    throw new Error("Quiz not found!");
  }

  const questions = await Question.find({ quiz: quizId })
    .select("-correctAnswers -__v")
    .populate("createdBy", "username email role");

  return questions;
};

const updateQuestion = async (questionId, userId, questionData) => {
  const question = await Question.findById(questionId);
  if (!question) {
    throw new Error("Question not found!");
  }

  if (question.createdBy.toString() !== userId) {
    throw new Error("You are not authorized to update this question!");
  }

  const updatableFields = ["question", "options", "correctAnswers"];
  const update = {};

  updatableFields.forEach((field) => {
    if (questionData[field] !== undefined) {
      update[field] = questionData[field];
    }
  });

  const updatedQuestion = await Question.findByIdAndUpdate(questionId, update, {
    new: true,
  })
    .populate("createdBy", "username email role")
    .populate("quiz", "title subject");

  if (!updatedQuestion) {
    throw new Error("Question not found!");
  }
  return updatedQuestion;
};

const deleteQuestion = async (questionId, userId) => {
  const question = await Question.findById(questionId);

  if (!question) {
    throw new Error("Question not found!");
  }

  if (question.createdBy.toString() !== userId) {
    throw new Error("You are not authorized to delete this question!");
  }

  await Question.findByIdAndDelete(questionId);

  return {
    message: "Question deleted successfully!",
    deletedQuestionId: questionId,
  };
};

module.exports = {
  createQuestion,
  getQuestionsByQuiz,
  updateQuestion,
  deleteQuestion,
};
