const { MongoClient } = require("mongodb");

//const url = "mongodb://127.0.0.1:27017";
const url="mongodb+srv://dadhichneelam478_db_user:qIVF2Wv0R7vlUEvk@cluster0.urfr0wj.mongodb.net"
const client = new MongoClient(url);
//let database="softech"
let database="sample_mflix"
async function connectDB() {
    try {
        await client.connect();

        console.log("MongoDB Connected");

        return client.db(database);
    } catch (error) {
        console.log(error);
        throw error;
    }
}

module.exports = connectDB;