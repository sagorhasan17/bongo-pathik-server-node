import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { MongoClient, ObjectId, ServerApiVersion } from 'mongodb';
dotenv.config();

const uri = process.env.MONGODB_URI;

const app = express();
const PORT = process.env.PORT || 5000;
// Middleware
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello, World!');
});

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});
async function server() {
  try {
    await client.connect();
    const database = client.db("bongoPathik");
    const destinationsCollection = database.collection("destinations");
// Create a new destination
    app.post('/destinations', async (req, res) => {
        const destinationData = req.body;
        const result = await destinationsCollection.insertOne(destinationData);
        res.json(result);
    })
// Get all destinations
    app.get('/destinations', async (req, res) => {
        const destinations = await destinationsCollection.find({}).toArray();
        res.json(destinations);
    })
// Get destination by ID
    app.get('/destinations/:id', async (req, res) => {
        const { id } = req.params;
        const destination = await destinationsCollection.findOne({ _id: new ObjectId(id) });
        res.json(destination);
    })
    // Update destination by ID
    app.patch('/destinations/:id', async (req, res) => {
        const { id } = req.params;
        const updatedDestination = req.body;
        const result = await destinationsCollection.updateOne({ _id: new ObjectId(id) }, { $set: updatedDestination });
        res.json(result);
    })
    // Delete destination by ID
    // app.delete('/destinations/:id', async (req, res) => {
    //     const { id } = req.params;
    //     const result = await destinationsCollection.deleteOne({ _id: new ObjectId(id) });
    //     res.json(result);
    // })
    





    await client.db("bongoPathik").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
server().catch(console.dir);

app.listen(PORT, () => {
    console.log(`This Server is Running on Port ${PORT}`);
});