import app from "./app.js";
import { PORT } from "./config.js";
import { connectToDatabase } from "./db.js";


try{
  await connectToDatabase();
}
catch(error){
  console.error("");
  process.exit(0);
}
app.listen(PORT, () => {
  console.log(`Movies API is running at http://localhost:${PORT}/api`);
});
