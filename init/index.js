const mongoose = require("mongoose");
const initData = require("./data");
const Listing = require("../models/listing");

const MONGO_URL = 'mongodb://127.0.0.1:27017/wanderlust';

main()
    .then(() => {
        console.log("Database connected SuccessFully");
    })
    .catch((error) => {
        console.log(error.message);
    });

async function main() {
    await mongoose.connect(MONGO_URL);  
}

const initDB = async () => {
    await Listing.deleteMany({});  // Just to delete the existing data
    
    // Adding Owner in DataBase
    initData.data = initData.data.map((obj) => ({ ...obj, owner: "699b1d6d7fa91c68eb027a38"}));

    // Delete k  baad insert
    await Listing.insertMany(initData.data);  // initData is an object and that data is our key which we used in data.js
    console.log("Data Was Initialized !");
}

initDB();