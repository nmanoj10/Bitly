const express = require("express");

const urlRouter = express.Router();

const authMiddleware = require("../middleware/auth.middleware")

const {
   createShortUrl,
   redirectUrl,
   getMyUrls,
   deleteUrl
} = require(
   "../controllers/url.controller"
);

urlRouter.post(
   "/shorten",
   authMiddleware,
   createShortUrl
);

urlRouter.get(
   "/my-urls",
   authMiddleware,
   getMyUrls
);

urlRouter.delete(
   "/:code",
   authMiddleware,
   deleteUrl
);

urlRouter.get(
   "/:code",
   redirectUrl
);

module.exports = urlRouter;