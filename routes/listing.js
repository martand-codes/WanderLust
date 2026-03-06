const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const Listing = require("../models/listing");
const { isLoggedIn, isOwner, validateListing } = require("../middleware");
const listingController = require("../controllers/listings");

// For multipart Form
const multer  = require('multer');

// Requiring For Cloud
const {storage} = require("../cloudConfig");
const upload = multer({ storage });  // Isse multer humare cloudinary file m save karwayega


// Using router.route

router.route("/")
.get( wrapAsync (listingController.index))  // Index Route
.post(
    isLoggedIn, 
    validateListing,
    upload.single("listing[image]"), 
    wrapAsync (listingController.createListing) // Create Route
);

// New Route  Isko Pehle Likhna Padega na Nhi toh Db sbko Id ki tarah lega

router.get("/new", isLoggedIn, listingController.renderNewForm);


router.route("/:id")
.get(wrapAsync (listingController.showListing))  // Show Route
.put(isLoggedIn, 
    isOwner,
    upload.single("listing[image]"), 
    validateListing,  
    wrapAsync (listingController.updateListing)) // Update Route
.delete(isLoggedIn,
        isOwner, 
        wrapAsync (listingController.destroyListing));  // Delete Route


// edit route

router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync (listingController.renderEditForm));


module.exports = router;