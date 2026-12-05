
const dotenv = require("dotenv") ;
const connectDB = require("./db/index.js");
const app = require("app.js") ; 
dotenv.config();


connectDB().then(() => {
  app.listen(process.env.PORT || 8000, () => {
    console.log(`Server is running on port ${process.env.PORT || 8000}`);
  });
}).catch((err) => {
  console.log("Error connecting to the database:!!!", err);
});

module.exports = app;