const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// We are using it for authentication So:

const passportLocalMongoose = require("passport-local-mongoose").default;  // It will prevent that server crash which is happening in latest version

// Defining User Schema

const userSchema = new Schema ({
    email: {
        type: String,
        required: true
    },
});

/* Debug Check 

console.log(passportLocalMongoose);
console.log(typeof passportLocalMongoose);

*/

userSchema.plugin(passportLocalMongoose); // Ye whi salting hashing m kaam aayega

module.exports = mongoose.model('User', userSchema);
