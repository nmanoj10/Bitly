// app.js

const express = require("express");

const cookieParser = require(
   "cookie-parser"
);

const authRouter = require(
   "./routes/auth.route"
);

const urlRouter = require(
   "./routes/url.route"
);

const errorMiddleware = require(
   "./middleware/error.middleware"
);

const app = express();

app.use(express.json());

app.use(cookieParser());

app.use("/api/auth", authRouter);

app.use("/api/url", urlRouter);

// global error middleware
app.use(errorMiddleware);

module.exports = app;