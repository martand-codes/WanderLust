const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const reviewSchema = new Schema ({
    comment: String,
    rating: {
        type: Number,
        min: 1,
        max: 5
    },
    createdAt: {
        type: Date,
        default: Date.now()
    },
    // For authorization of reviews
    author: {
        type: Schema.Types.ObjectId,
        ref: "User",    //Jo Review kr raha ho wo loggedin hona chaiye
    },
});

module.exports = mongoose.model("Review", reviewSchema); 