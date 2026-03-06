// Hume Auth k liye listings ki zaroorat hai
const Listing = require("./models/listing");

// For auth of reviews
const Review = require("./models/review");

// Validate Listing ko bhi yhi le aaya toh
const { listingSchema, reviewSchema } = require("./schema");
const ExpressError = require("./utils/ExpressError");


// Bhut saare middlewares the toh seperate function bana liya
// Har jagah isLoggedIn use karna tha toh har jagah ye condition likhne se better hai ki middleware define kro and har jagah naame likh do
module.exports.isLoggedIn = (req, res, next) => {
    // Connecting LogIN by using passport
    if(!req.isAuthenticated()) {  // Because isAuthenticated is not a Global Function it's a passport function
        
        // We want ki jaise hi login ho tb wo jis path pr jana chah raha tha chala jaaye
        // redirectUrl save
        req.session.redirectUrl = req.originalUrl;

        req.flash("error", "you must be loggedIn to Create Listing");
        return res.redirect("/login"); // return krna zaroori tha nhi toh next call ho jata 
    }
    next();
};

// passport  by default delete kr deta hai sessions ko
// To prevent save it in locals

module.exports.saveRedirectUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};


// Authorization middleware

module.exports.isOwner =  async(req, res, next) => {
    let { id } = req.params;

    // To protect routes we will update in 2 parts
    let listing = await Listing.findById(id);  // Sirf Check kro ki Wo Id hai ki nhi
    if(!listing.owner._id.equals(res.locals.currUser._id)) {
        req.flash("error", "You Don't have the Authorization");
        return res.redirect(`/listings/${id}`);
    }
    next();
};

// middleware for listings

module.exports.validateListing = (req, res, next) => {
    let {error} = listingSchema.validate(req.body);  // It will check and validate the whole body which we have defined joi
    if(error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};


// middleware for reviews

module.exports.validateReview = (req, res, next) => {
    let {error} = reviewSchema.validate(req.body);  // It will check and validate the whole body which we have defined joi
    if(error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};

// Authorization middleware

module.exports.isReviewAuthor =  async(req, res, next) => {
    let { id, reviewId } = req.params;

    // To protect routes we will update in 2 parts
    let review = await Review.findById(reviewId);  // Sirf Check kro ki Wo Id hai ki nhi
    if(!review.author.equals(res.locals.currUser._id)) {
        req.flash("error", "You Don't have the Authorization");
        return res.redirect(`/listings/${id}`);
    }
    next();
};