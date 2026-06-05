// import dotenv from "dotenv";
// import connectDB from "./db/db.js";
// import app from "./app.js";

// dotenv.config();

// connectDB()
// .then(() => {

//   app.listen(process.env.PORT || 8000, () => {
//     console.log(`Server running on port ${process.env.PORT}`);
//   });

// })
// .catch((err)=>{
//   console.log("MongoDB connection failed", err);
// });
import dotenv from "dotenv";
dotenv.config();   // MUST be first

import connectDB from "./db/db.js";
import app from "./app.js";

connectDB()
.then(() => {

  app.listen(process.env.PORT || 8000, () => {
    console.log(`Server running on port ${process.env.PORT}`);
  });

})
.catch((err)=>{
  console.log("MongoDB connection failed", err);
});