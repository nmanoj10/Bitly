// controllers/url.controller.js

const asyncHandler = require(
   "../utils/asyncHandler"
);

const {
   createShortUrlService,
   redirectUrlService,
   getMyUrlsService,
   deleteUrlService
} = require("../services/url.service");

const createShortUrl = asyncHandler(
   async (req,res)=>{

      const data =
      await createShortUrlService(
         req.body,
         req.user
      );

      res.status(201).json({
         success:true,
         data
      });

   }
);

const redirectUrl = asyncHandler(
   async (req,res)=>{

      const url =
      await redirectUrlService(
         req.params.code
      );

      res.redirect(url);

   }
);

const getMyUrls = asyncHandler(
   async (req,res)=>{

      const urls =
      await getMyUrlsService(
         req.user
      );

      res.status(200).json({
         success:true,
         urls
      });

   }
);

const deleteUrl = asyncHandler(
   async (req,res)=>{

      await deleteUrlService(
         req.params.code,
         req.user
      );

      res.status(200).json({
         success:true,
         message:"URL deleted"
      });

   }
);

module.exports = {
   createShortUrl,
   redirectUrl,
   getMyUrls,
   deleteUrl
};