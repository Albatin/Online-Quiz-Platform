const express = require("express");
const mongoDbConnection = require("./db/connection");
const dotenv = require("dotenv");
const userRoute = require("./routes/user.routes");
const profileRoute = require("./routes/profile.routes");
const quizRoute = require("./routes/quiz.routes");
const questionRoute = require("./routes/question.routes");
const resultRoute = require("./routes/result.routes");

dotenv.config();

const app = express();

mongoDbConnection();

const port = process.env.PORT;

app.use(express.json());

app.use("/api/user", userRoute);
app.use("/api/profile", profileRoute);
app.use("/api/quiz", quizRoute);
app.use("/api/questions", questionRoute);
app.use("/api/result", resultRoute);

app.listen(port, () => console.log(`Server started on port ${port}`));
