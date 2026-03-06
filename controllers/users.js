const User = require("../models/user");



module.exports.renderSignUpForm =  (req, res) => {
    res.render("users/signup.ejs");
};

module.exports.signUp = async (req, res) => {  // async kyu? kyunki isse MongoDb m changes aayenge

    // Hum chahte hain ek Flash message aaye and hum redirect kr jaaye then We have to use Try and Catch

    try{
        // post ha tb extract toh karna padega na
    let { username, email, password } = req.body;
    const newUser = new User ({ email, username});
    const registeredUser = await User.register(newUser, password);  // Whi name aur password pass krte hain .register m
    // We want jaise hi user signUp kiya tb wo loggedin bhi ho jaaye
    req.login(registeredUser, (err) => {
        if (err) {
            return next(err);
        }
        req.flash("success", "User Was Registered!");
        res.redirect("/listings");
    });
    
    } catch (err) {
        req.flash("error", err.message);
        res.redirect("/signup");
    }
    
};

module.exports.renderLoginForm = (req, res) => {
    res.render("users/login.ejs");
};

module.exports.login = async (req, res)=> {
        req.flash("success", "Welcome Back!");
        // Fix
        let redirectUrl = res.locals.redirectUrl || "/listings";
        res.redirect(redirectUrl); // In res.locals.redirectUrl = Agar koi button pr click nhi kiye tb page not found aa raha tha Hum /listings pr nhi jaa rhe the
};

module.exports.logout = (req, res, next) => {
    req.logout((err) => {   // Ye ek passport ki function hai jo ek callback return karti hai
        if (err) {
            return next(err);
        }
        req.flash("success", "You are loggedOut");
        res.redirect("/listings");
    });
};