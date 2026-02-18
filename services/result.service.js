const Result = require("../models/Result");
const Question = require("../models/Question");
const Quiz = require("../models/Quiz");
const userService = require("./user.service");

const submitResult = async (userId, quizId, answers) => {
  const user = await userService.findUserById(userId);
  if (!user) {
    throw new Error("User not found!");
  }

  const existingResult = await Result.findOne({ user: userId, quiz: quizId });
  if (existingResult) {
    throw new Error("You have already submitted this quiz!");
  }

  const quiz = await Quiz.findById(quizId);
  if (!quiz) {
    throw new Error("Quiz not found!");
  }

  if (!quiz.isActive) {
    throw new Error("This quiz is not available for submission!");
  }

  const questions = await Question.find({ quiz: quizId });
  if (!questions.length) {
    throw new Error("No questions found for this quiz!");
  }

  if (answers.length !== questions.length) {
    throw new Error(`Please answer all ${questions.length} questions!`);
  }

  let correct = 0;
  let wrong = 0;

  questions.forEach((q) => {
    const studentAnswer = answers.find(
      (a) => a.questionId === q._id.toString(),
    );
    if (studentAnswer !== undefined) {
      const answerIndex = Number(studentAnswer.answer);

      if (answerIndex < 0 || answerIndex >= q.options.length) {
        throw new Error(
          `Invalid answer index for question with id: ${q._id} or ${q.question}`,
        );
      }

      if (answerIndex === Number(q.correctAnswers)) {
        correct++;
      } else {
        wrong++;
      }
    } else {
      wrong++;
    }
  });

  const totalQuestions = questions.length;
  const score = Math.round((correct / totalQuestions) * 100);

  const newResult = new Result({
    user: userId,
    quiz: quizId,
    totalQuestions,
    correct,
    wrong,
    score,
  });

  await newResult.save();

  return {
    message: "Result submitted successfully!",
    result: newResult,
  };
};

const getMyResults = async (userId) => {
  const results = await Result.find({ user: userId }).populate(
    "quiz",
    "title subject",
  );

  return results;
};

const getResultsByQuiz = async (quizId) => {
  const results = await Result.find({ quiz: quizId })
    .populate("user", "username email")
    .populate("quiz", "title subject");

  return results;
};

module.exports = {
  submitResult,
  getMyResults,
  getResultsByQuiz,
};
