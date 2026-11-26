import "dotenv/config";
import { MongoClient} from "mongodb";

//hitta var databasen är
const mongoUri = process.env.MONGODB_URI;
const client = new MongoClient(mongoUri);

//vänta på koppling 
await client.connect();

//hitta collection
const db = client.db("my_games");

console.log("Connected to MongoDB!");

export default(db);