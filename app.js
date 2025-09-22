const { MongoClient } = require("mongodb");

const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);

const dbName = "myDatabase";

async function main(){
    try {
        await client.connect();
        console.log("Connect to MongoDB");

        const db = client.db(dbName);
        const users = db.collection("users");

        await users.insertMany([
            { name: "Andjey", age: 25},
            { name: "Katya", age: 22},
        ]);

        console.log("Add users");

        const allUsers = await users.find().toArray();
        console.log("All users", allUsers);

        const katya = await users.findOne({ name: "Katya" });
        console.log("Search:", katya);

        await users.updateOne({ name: "Andrey" }, { $set: { age: 26 } });
        console.log("Date update");

        await users.deleteOne({ name: "Katya" });
        console.log("User delete");
        
    } catch (err) {
        console.error("Error:", err);
    } finally {
        await client.close();
    }
}

main();