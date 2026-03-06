
/* DataBase Comments */

/* Validation should happen in layers.

Think of it like airport security:

Layer 1: Ticket check (Frontend UX)
Layer 2: Security scan (Joi)
Layer 3: Final boarding gate check (Mongoose)

You don’t rely on only one.  */

// Mongo Db m Sql jaisa foreign key bana kr relate nhi kar sakte hai We generally Store ID

// const listing = await Listing.findById(id).populate("reviews"); For?

/*  It performs a second query internally.

Step 1:
Find listing.

Step 2:
Look at reviews array → see ObjectIds.

Step 3:
Fetch those Review documents.

Step 4:
Replace IDs with full review objects.

*/



/* Router Comments */


// const router = express.Router();  Write this to use this

// Common Part delete krte hain