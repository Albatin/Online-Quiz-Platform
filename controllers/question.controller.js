const questionService = require("../services/question.service");

const createQuestion = async (req, res) => {
  try {
    const quizId = req.params.quizId;
    const userId = req.user.id;

    const newQuestion = await questionService.createQuestion(
      userId,
      quizId,
      req.body,
    );

    res
      .status(201)
      .json({ message: "Question created successfully!", newQuestion });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getQuestionsByQuiz = async (req, res) => {
  try {
    const { quizId } = req.params;

    const questions = await questionService.getQuestionsByQuiz(quizId);

    res.status(200).json({ questions });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateQuestion = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const updatedQuestion = await questionService.updateQuestion(
      id,
      userId,
      req.body,
    );

    res.status(200).json({
      message: "Question updated successfully!",
      question: updatedQuestion,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteQuestion = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const result = await questionService.deleteQuestion(id, userId);

    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  createQuestion,
  getQuestionsByQuiz,
  updateQuestion,
  deleteQuestion,
};
