import "./src/config/env.js"; // must be the very first import
import app from "./app.js";
import connectDb from "./src/config/db.js";

const port = process.env.PORT;

connectDb();

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});