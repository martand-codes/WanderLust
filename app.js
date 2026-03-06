const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

if(process.env.NODE_ENV != "production") {  // Iska mtlb in production Hume Kabhi .env file ko use nhi karna hai
    require('dotenv').config();  // Accquiring .env file
};


const express = require("express");
const mongoose = require("mongoose");

const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate"); // It is used for Templating Specially for layouts like footers etc.

const ExpressError = require("./utils/ExpressError");

// Accquiring Sessions

const session = require("express-session");
const MongoStore = require('connect-mongo').default; // For deployement

// Accquiring Flash

const flash = require("connect-flash");

// Through router

const listingRouter = require("./routes/listing");
const reviewRouter = require("./routes/review");
const userRouter = require("./routes/user");

// ConFiguring Passport

const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user");
const { get } = require("http");



const app = express();


// const MONGO_URL = 'mongodb://127.0.0.1:27017/wanderlust';
// Why we commented it out because we are now storing in cloud

const dbUrl = process.env.ATLASDB_URL;



// app.use("viewengine", "ejs");

main()
    .then(() => {
        console.log("Database connected SuccessFully");
    })
    .catch((error) => {
        console.log(error.message);
    });

async function main() {
    await mongoose.connect(dbUrl);  
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));


// for mongo sessions

const store = MongoStore.create({
    mongoUrl: dbUrl,
    crypto: {  // For encryption
        secret: process.env.SECRET,
    },
    touchAfter: 24 * 3600,  // touchAfter means ki tab refresh kre tb bhi humari content rahe
});

// For error Handling

store.on("error", (err) => {
    console.log("Error in Mongo Session Store", err);
});

// Seesion Options

const sessionOptions = {
    store, // store ghusa diya inside session options
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    // defining cookies
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,  // For 7 days in milliseconds
        maxAge:  7 * 24 * 60 * 60 * 1000,
        httpOnly: true   // For Security for preventing cross Scripting Attacks
    },
};

/*

app.get("/", ((req, res) => {
    res.send("Server is HEalthy");
}));

*/



// To use sessions

app.use(session (sessionOptions));
// Check krne k liye whi inspect and application waha session ID dikh jayegi
// Just after sessions we will use flash
app.use(flash());  // Humesha routes se pehle flash ko use karna padega kyunki flash routes ki help se hi use hoti hai


// Passport middlewares : Passport k liye Session zaroori hai

app.use(passport.initialize());  // Syntax hai
app.use(passport.session());  // Syntax hai Taaki User ko baar baar login nhi karna pade
passport.use(new LocalStrategy(User.authenticate()));

// use static serialize and deserialize of model for passport session support
passport.serializeUser(User.serializeUser());  // To Store Info of user
passport.deserializeUser(User.deserializeUser());  // To destore Info of user


// Flash Middleware

app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    // console.log(res.locals.success);
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
});

// Demo User

/*

app.get("/demouser", async (req, res) => {
    let fakeUser = new User ({
        email: "student@getMaxListeners.com",
        username: "delta-student"  // Passport by default store kr deta hai
    });

    let registeredUser = await User.register(fakeUser, "helloWorld");  // helloWorld is the password
    res.send(registeredUser);
});

*/

app.use("/listings", listingRouter);   // For Accquiring listings via Router

app.use("/listings/:id/reviews", reviewRouter); // For Accquiring review.js via Router

app.use("/", userRouter);




// For Page NOT Found

app.use((req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));
});


// Error Handling Middleware

app.use((err, req, res, next) => {
    let {statusCode = 500, message = "Something Went Wrong"} = err;  // Deconstructing the ExpressError
    res.status(statusCode).render("error.ejs", {message});
    // res.status(statusCode).send(message);
});

app.listen(8080, (req, res) => {
    console.log("Server is listening to port 8080");
});