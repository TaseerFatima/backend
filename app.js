// const express = require("express");
// const mongoose = require("mongoose");
// const userModel = require("./usermodel");

// const app = express();

// // MongoDB connection
// mongoose.connect("mongodb://127.0.0.1:27017/mongopractice")
//   .then(() => console.log("mongoose connected"))
//   .catch(err => console.log(err));

// app.get("/", (req, res) => {
//   res.send("hello");
// });

// // Create
// app.get("/create", async (req, res) => {
//   try {
//     let createduser = await userModel.create({
//       name: "Taseer",
//       email: "fatimataseer@gmail.com",
//       username: "TASEER FATIMA",
//       age: 21,
//     });
//     res.send(createduser);
//   } catch (err) {
//     res.status(500).send(err);
//   }
// });

// // Update
// app.get("/update", async (req, res) => {
//   try {
//     let updateduser = await userModel.findOneAndUpdate(
//       { name: "Taseer" },
//       { name: "Ayesha" },
//       { new: true }
//     );
//     res.send(updateduser);
//   } catch (err) {
//     res.status(500).send(err);
//   }
// });

// // Read
// app.get("/read", async (req, res) => {
//   try {
//     let readuser = await userModel.find();
//     res.send(readuser);
//   } catch (err) {
//     res.status(500).send(err);
//   }
// });

// // Delete
// app.get("/delete", async (req, res) => {
//   try {
//     let deleteduser = await userModel.findOneAndDelete({ name: "Taseer" });
//     res.send(deleteduser);
//   } catch (err) {
//     res.status(500).send(err);
//   }
// });

// app.listen(3000, () => {
//   console.log("🚀 Server running on http://localhost:3000");
// });





const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const userModel = require("./models/user");

const app = express();


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://127.0.0.1:27017/mydatabase")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ MongoDB Error:", err));

app.post("/api/users", async (req, res) => {
  try {
    const { name, email, image } = req.body;
    const user = await userModel.create({ name, email, image });
    res.status(201).json(user);
  } catch (err) {
    console.error("Create Error:", err);
    res.status(500).json({ error: "Failed to create user" });
  }
});

app.get("/api/users", async (req, res) => {
  try {
    const users = await userModel.find();
    res.json(users);
  } catch (err) {
    console.error("Fetch Error:", err);
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

app.get("/api/users/:id", async (req, res) => {
  try {
    const user = await userModel.findById(req.params.id);
    res.json(user);
  } catch (err) {
    console.error("Find Error:", err);
    res.status(500).json({ error: "Failed to fetch user" });
  }
});

app.put("/api/users/:id", async (req, res) => {
  try {
    const { name, email, image } = req.body;
    const user = await userModel.findByIdAndUpdate(
      req.params.id,
      { name, email, image },
      { new: true }
    );
    res.json(user);
  } catch (err) {
    console.error("Update Error:", err);
    res.status(500).json({ error: "Failed to update user" });
  }
});

app.delete("/api/users/:id", async (req, res) => {
  try {
    await userModel.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
  } catch (err) {
    console.error("Delete Error:", err);
    res.status(500).json({ error: "Failed to delete user" });
  }
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
