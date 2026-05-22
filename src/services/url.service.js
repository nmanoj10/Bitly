// services/url.service.js

const { nanoid } = require("nanoid"); //it generates the short URL code.

const validator = require("validator"); //validating user input

const URL = require("../models/url.model");

const createShortUrlService = async (
   data,
   user
) => {

   const {
      originalUrl,
      expiresAt
   } = data;

   // validate URL
   if (
      !validator.isURL(originalUrl)
   ) {

      const error = new Error(
         "Invalid URL"
      );

      error.status = 400;

      throw error;
   }

   // prevent infinite redirect loop
   if (
      originalUrl.includes(
         "localhost:3000"
      )
   ) {

      const error = new Error(
         "Cannot shorten own URL"
      );

      error.status = 400;

      throw error;
   }

   // prevent collision
   let shortCode;

   let exists = true;

   while (exists) {

      shortCode = nanoid(6);

      exists = await URL.findOne({
         shortCode
      });

   }

   const shortUrl =
   await URL.create({
      originalUrl,
      shortCode,
      expiresAt,
      user:user._id
   });

   return shortUrl;

};

const redirectUrlService = async (
   code
) => {

   const url = await URL.findOne({
      shortCode:code
   });

   if (!url) {

      const error = new Error(
         "URL not found"
      );

      error.status = 404;

      throw error;
   }

   // check expiry
   if (
      url.expiresAt &&
      new Date() > url.expiresAt
   ) {

      const error = new Error(
         "URL expired"
      );

      error.status = 410;

      throw error;
   }

   // increment clicks
   await URL.findOneAndUpdate(
      {
         shortCode:code
      },
      {
         $inc:{ clicks:1 }
      }
   );

   return url.originalUrl;

};

const getMyUrlsService = async (
   user
) => {

   const urls = await URL.find({
      user:user._id
   })
   .sort({
      createdAt:-1
   });

   return urls;

};

const deleteUrlService = async (
   code,
   user
) => {

   const url = await URL.findOne({
      shortCode:code
   });

   if (!url) {

      const error = new Error(
         "URL not found"
      );

      error.status = 404;

      throw error;
   }

   // ownership validation
   if (
      url.user.toString() !==
      user._id.toString()
   ) {

      const error = new Error(
         "Unauthorized"
      );

      error.status = 401;

      throw error;
   }

   await URL.findByIdAndDelete(
      url._id
   );

};

module.exports = {
   createShortUrlService,
   redirectUrlService,
   getMyUrlsService,
   deleteUrlService
};