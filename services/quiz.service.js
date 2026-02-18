const Quiz = require("../models/Quiz");
const userService = require("./user.service");

const createQuiz = async (userId, quizData) => {
  const user = await userService.findUserById(userId);
  if (!user) {
    throw new Error("User not found!");
  }

  const newQuiz = new Quiz({
    title: quizData.title,
    subject: quizData.subject,
    createdBy: userId,
  });

  await newQuiz.save();

  const populatedQuiz = await Quiz.findById(newQuiz._id).populate(
    "createdBy",
    "username email role",
  );

  return populatedQuiz;
};

const getAllQuizzes = async () => {
  const quizzes = await Quiz.find().populate(
    "createdBy",
    "username email role",
  );
  return quizzes;
};

const getQuizById = async (quizId) => {
  const quiz = await Quiz.findById(quizId).populate(
    "createdBy",
    "username email role",
  );
  if (!quiz) {
    throw new Error("Quiz not found!");
  }
  return quiz;
};

const updateQuiz = async (quizId, userId, quizData) => {
  const quiz = await Quiz.findById(quizId);
  if (!quiz) {
    throw new Error("Quiz not found!");
  }

  if (quiz.createdBy.toString() !== userId) {
    throw new Error("You are not authorized to update this quiz!");
  }

  const updatableFields = ["title", "subject", "isActive"];
  const update = {};
  updatableFields.forEach((field) => {
    if (quizData[field] !== undefined) {
      update[field] = quizData[field];
    }
  });

  const updatedQuiz = await Quiz.findByIdAndUpdate(quizId, update, {
    new: true,
  }).populate("createdBy", "username email role");

  if (!updatedQuiz) {
    throw new Error("Quiz not found!");
  }

  return updatedQuiz;
};

const deleteQuiz = async (quizId, userId) => {
  const quiz = await Quiz.findById(quizId);
  if (!quiz) {
    throw new Error("Quiz not found!");
  }

  if (quiz.createdBy.toString() !== userId) {
    throw new Error("You are not authorized to delete this quiz!");
  }

  await Quiz.findByIdAndDelete(quizId);

  return {
    message: "Quiz deleted successfully!",
    deletedQuizId: quizId,
  };
};

module.exports = {
  createQuiz,
  getAllQuizzes,
  getQuizById,
  updateQuiz,
  deleteQuiz,
};
