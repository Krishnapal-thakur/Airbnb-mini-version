const express =require("express");
const router = express.Router({ mergeParams: true });         //jese parent route me koi parameter he or use ham child route me merge karna chate he to ye (mergeparams....) likte he 
const wrapAsync = require("../utils/wrapAsync");
const  ExpressError= require("../utils/ExpressError.js");

const Review =require("../models/review.js");
const Listing = require("../models/listing.js");
const {validateReview, isLoggedIn, isReviewAuthor} =require("../middleware.js");

const reviewController = require("../controllers/reviews.js");


//Reviews
// Post Route of Reviews

router.post(
    "/", 
    isLoggedIn,  //check kya wo user login he then check validation
    validateReview,
    wrapAsync(reviewController.createReview)
);


//Delete Review Route

router.delete(
    "/:reviewId",
     isLoggedIn,
     isReviewAuthor,
    wrapAsync(reviewController.destroyReview)
);

module.exports = router;

