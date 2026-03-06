

/* For app.js  */


// method-override: To use put and delete requests

// const path = require("path"); Taaki hum os independent path define kr paaye

// const ejsMate = require("ejs-mate"); // It is used for Templating Specially for layouts like footers etc.

/* Why do we use sessions?

It allows the server to:
Create a session object for a user
Store data server-side
Send a session ID to the client in a cookie
Use that session ID on future requests  */

// Sessions humesha Passport & flash se pehle

// app.use(express.urlencoded({extended: true})); It is used for parsing without it req.body will not work

/* app.engine("ejs", ejsMate);
 Because:
Default EJS doesn’t support layouts
ejs-mate adds layout inheritance
It keeps templates clean
It improves maintainability
It makes SSR structure scalable  */

