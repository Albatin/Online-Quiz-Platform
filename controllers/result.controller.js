const resultService = require("../services/result.service");

const submitResult = async (req, res) => {
  try {
    const userId = req.user.id;
    const quizId = req.params.quizId;
    const answers = req.body.answers;

    if (!answers || !answers.length) {
      return res.status(400).json({ message: "Answers are required!" });
    }

    const result = await resultService.submitResult(userId, quizId, answers);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getMyResults = async (req, res) => {
  try {
    const userId = req.user.id;
    const results = await resultService.getMyResults(userId);

    if (!results || results.length === 0) {
      return res.status(404).json({ message: "No results found!" });
    }

    res.status(200).json({ results });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getResultsByQuiz = async (req, res) => {
  try {
    const quizId = req.params.quizId;
    const results = await resultService.getResultsByQuiz(quizId);

    if (!results || results.length === 0) {
      return res
        .status(404)
        .json({ message: "No results found for this quiz!" });
    }

    res.status(200).json({ results });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  submitResult,
  getMyResults,
  getResultsByQuiz,
};
