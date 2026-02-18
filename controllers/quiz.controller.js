const quizService = require("../services/quiz.service");

const createQuiz = async (req, res) => {
  try {
    const userId = req.user.id;
    const quizData = req.body;
    const quiz = await quizService.createQuiz(userId, quizData);
    res.status(201).json({ message: "Quiz created successfully!", quiz });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getAllQuizzes = async (req, res) => {
  try {
    const quizzes = await quizService.getAllQuizzes();
    res.status(200).json(quizzes);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getQuizById = async (req, res) => {
  try {
    const quizId = req.params.id;
    const quiz = await quizService.getQuizById(quizId);
    res.status(200).json(quiz);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

const updateQuiz = async (req, res) => {
  try {
    const quizId = req.params.id;
    const userId = req.user.id;
    const quizData = req.body;
    const updatedQuiz = await quizService.updateQuiz(quizId, userId, quizData);
    res.status(200).json({
      message: "Quiz updated successfully!",
      quiz: updatedQuiz,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteQuiz = async (req, res) => {
  try {
    const quizId = req.params.id;
    const userId = req.user.id;
    const result = await quizService.deleteQuiz(quizId, userId);
    res.status(200).json(result);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

module.exports = {
  createQuiz,
  getAllQuizzes,
  getQuizById,
  updateQuiz,
  deleteQuiz,
};
