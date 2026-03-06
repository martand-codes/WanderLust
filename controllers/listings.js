// Yaha par hum callbacks ko laa rahe


const Listing = require("../models/listing");

// For index route

module.exports.index = async (req, res) => {
    let allListings = await Listing.find({});
    res.render("listings/index", {allListings});
};

module.exports.renderNewForm =  (req, res) => {
    res.render("listings/new");
};

module.exports.showListing = async(req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id)
    .populate({path: "reviews", populate: {path: "author"},})   // For review Author name we have to populate it by using nested populate
    .populate("owner");
    if(!listing) {
        req.flash("error", "Listing Does Not Exist!");
        res.redirect("/listings");
    }
    res.render("listings/show", {listing}); 
};

module.exports.createListing = async (req, res, next) => {
    // During Upload Hume 2 cheeze nikalni thi path and filename
    let url = req.file.path;
    let filename = req.file.filename;
   
    const newListing = new Listing (req.body.listing);
    newListing.owner = req.user._id;  // This will fix when we create a new user and it was asking about the username
    newListing.image = {url, filename};
    await newListing.save();
    req.flash("success", "New Listing Created!");
    res.redirect("/listings");
   
};

module.exports.renderEditForm = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if(!listing) {
        req.flash("error", "Listing Does Not Exist!");
       return res.redirect("/listings");
    }

    // For previewing image in edit form in Low Quality
    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/h_300,w_250");
    res.render("listings/edit", { listing, originalImageUrl});
};

module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findByIdAndUpdate(id, {...req.body.listing});  // We are deconstructing
    
    // Jb file upload kre tb hi ye kaam kre and we check with undefined
    if (typeof req.file !== "undefined") {
    // During Upload Hume 2 cheeze nikalni thi path and filename
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = {url, filename};
    await listing.save();
    }
    
    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {
    let { id } = req.params;
    let deleteListing = await Listing.findByIdAndDelete(id);
    console.log(deleteListing);
    req.flash("success", "Listing Deleted!");
    res.redirect("/listings")
};