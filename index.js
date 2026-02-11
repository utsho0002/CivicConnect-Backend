const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

//JWT Code-------
// const serviceAccount = require("./firebase-admin-key.json");
const decoded = Buffer.from(process.env.FB_SERVICE_KEY, "base64").toString(
  "utf8",
);
const serviceAccount = JSON.parse(decoded);
const admin = require("firebase-admin");
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const verifyFBToken = async (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) {
    return res.status(401).send({ message: "unauthorized access" });
  }
  try {
    const idToken = token.split(" ")[1];
    const decoded = await admin.auth().verifyIdToken(idToken);
    req.decoded_email = decoded.email;
    next();
  } catch (error) {
    return res.status(401).send({ message: "unauthorized access" });
  }
};


//-----------------------------------------------
const port = 3000;

const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.rnzx4of.mongodb.net/?appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // await client.connect();

    const database = client.db("CivicConnect");
    const userCollection = database.collection("users");
    const reportIssues = database.collection("reports");
    const announcementCollection = database.collection("announcements");



    // Create User
    app.post("/users", async (req, res) => {
      const userInfo = req.body;
      userInfo.createdAt = new Date();
      userInfo.role = "citizen";
      userInfo.status = "active";
      const result = await userCollection.insertOne(userInfo);
      res.send(result);
    });

    // Add reports
    app.post("/reports", verifyFBToken, async (req, res) => {
      const data = req.body;
      const result = await reportIssues.insertOne(data);
      res.send(result);
    });

    // Get user role
    app.get("/users/role/:email", async (req, res) => {
      const { email } = req.params;
      const query = { email: email };
      const result = await userCollection.findOne(query);
      res.send(result);
    });

    // get all reportIssues
    app.get("/all-report", verifyFBToken, async (req, res) => {
      const result = await reportIssues.find().toArray();
      res.send(result);
    });

    // get a single report
    app.get("/dashboard/report/:id", verifyFBToken, async (req, res) => {
      try {
        const id = req.params.id;
        const query = { _id: new ObjectId(id) };
        const result = await reportIssues.findOne(query);
        if (!result) {
          return res.status(404).send({ message: "Request not found" });
        }
        res.send(result);
      } catch (error) {
        res.status(500).send({ message: "Internal Server Error" });
      }
    });

    // Update status
    app.patch("/dashboard/report/:id", verifyFBToken, async (req, res) => {
      try {
        const id = req.params.id;
        const filter = { _id: new ObjectId(id) };
        const updatedData = req.body;
        delete updatedData._id;
        const updateDoc = { $set: updatedData };
        const result = await reportIssues.updateOne(filter, updateDoc);
        res.send(result);
      } catch (error) {
        res.status(500).send({ message: "Internal Server Error" });
      }
    });

    // Update votes
    app.patch("/dashboard/vote/:id", verifyFBToken, async (req, res) => {
      const id = req.params.id;
      const filter = { _id: new ObjectId(id) };
      const updatedData = req.body;
      delete updatedData._id;
      const updateDoc = { $set: updatedData };
      const result = await reportIssues.updateOne(filter, updateDoc);
      res.send(result);
    });

    app.get("/users", verifyFBToken, async (req, res) => {
      const result = await userCollection.find().toArray();
      res.send(result);
    });


    app.patch("/update/user/status", verifyFBToken, async (req, res) => {
      const { email, status } = req.query;
      const query = { email };
      const updateStatus = { $set: { status } };
      const result = await userCollection.updateOne(query, updateStatus);
      res.send(result);
    });

    app.patch("/update/user/role", verifyFBToken, async (req, res) => {
      const { email, role } = req.query;
      const query = { email };
      const updateStatus = { $set: { role } };
      const result = await userCollection.updateOne(query, updateStatus);
      res.send(result);
    });

    // my reports
    app.get("/my-reports/:email", verifyFBToken, async (req, res) => {
      const email = req.params.email;
      const query = { reporterEmail: email };
      const result = await reportIssues.find(query).toArray();
      res.send(result);
    });

    // delete my report
    app.delete("/report/:id", verifyFBToken, async (req, res) => {
      const { id } = req.params;
      const query = { _id: new ObjectId(id) };
      const result = await reportIssues.deleteOne(query);
      res.send(result);
    });

    // 1. Get User Info (To find their district)
    app.get("/users/:email", verifyFBToken, async (req, res) => {
      const email = req.params.email;
      const user = await userCollection.findOne({ email: email });
      res.send(user);
    });

    // 2. Get Reports by District (Case Insensitive)
    app.get("/reports/district/:district", verifyFBToken, async (req, res) => {
      const district = req.params.district;
      const query = { district: district };
      const result = await reportIssues.find(query).toArray();
      res.send(result);
    });

    // Update points
    app.patch(
      "/users/update-points/:email",
      verifyFBToken,
      async (req, res) => {
        const email = req.params.email;
        const { amount } = req.body;

        const filter = { email: email };

        const updateDoc = {
          $set: { points: Number(amount) },
        };
        const result = await userCollection.updateOne(filter, updateDoc);
        res.send(result);
      },
    );

    // 1. Get User Info (To find their district)
    app.get("/reporter/:email", verifyFBToken, async (req, res) => {
      const email = req.params.email;
      const user = await userCollection.findOne({ email: email });
      res.send(user);
    });

    app.patch(
      "/users/update-points-50/:email",
      verifyFBToken,
      async (req, res) => {
        const email = req.params.email;
        const { amount } = req.body;
        const filter = { email: email };
        const updateDoc = {
          $set: { points: Number(amount) },
        };
        const result = await userCollection.updateOne(filter, updateDoc);
        res.send(result);
      },
    );

    app.post("/announcements", verifyFBToken, async (req, res) => {
      const data = req.body;
      const result = await announcementCollection.insertOne(data);
      res.send(result);
    });

    app.get('/announcements',  async (req, res) => {    
        const result = await announcementCollection.find().toArray();
        res.send(result);     
    });

   

    // =============================================================
    // 2. GET: Get All Users by District
    // Matches Frontend: axios.get(`${BASE_URL}/users/district/${district}`)
    // =============================================================
    app.get('/users/district/:district', async (req, res) => {
        const district = req.params.district;
        
        // Case-insensitive search for district matches
        // e.g., "Dhaka" matches "dhaka"
        const query = { 
            district: { $regex: new RegExp(`^${district}$`, 'i') } 
        };

        const result = await userCollection.find(query).toArray();
        res.send(result);
    });

    // =============================================================
    // 3. PATCH: Update User Status (Enable/Disable)
    // Matches Frontend: axios.patch(`${BASE_URL}/users/status/${citizen._id}`)
    // =============================================================
    app.patch('/users/status/:id', async (req, res) => {
      const id = req.params.id;
      const { status } = req.body; // { status: "active" } or { status: "disabled" }

      const filter = { _id: new ObjectId(id) };
      const updateDoc = {
        $set: {
          status: status
        }
      };

      const result = await userCollection.updateOne(filter, updateDoc);
      res.send(result);
    });


  } catch (err) {
    console.log("MongoDB Connection Error:", err);
  }
}
run();
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
