const mongoose = require("mongoose");
const Schema = mongoose.Schema;  // We have to accquire Schema also
const Review = require("./review");

const listingSchema = new Schema ({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    image: {
        filename: String,
        url: {
            type: String,
            default: "https://upload.wikimedia.org/wikipedia/commons/1/14/No_Image_Available.jpg?20200913095930",
             set: (v) => v === "" ? "https://upload.wikimedia.org/wikipedia/commons/1/14/No_Image_Available.jpg?20200913095930" : v,
        }
    },
    price: {
        type: Number
    },
    location: {
        type: String,
    },
    country: {
        type: String,
    },
    
    // reviews It's a one to many condition so let's store in array

    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review"
        },
    ],

    // For Owner

    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },

});

// For Handling Delete Listing and Reviews

// Mongoose MiddleWare

listingSchema.post("/findOneAndDelete", async(listing) => {
    if(listing) {
        await Review.deleteMany({ _id: {$in: listing.reviews}});
    }
});


const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;