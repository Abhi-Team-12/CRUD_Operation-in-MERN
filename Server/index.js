const express = require('express');
const mogoose = require('mongoose');
const cors = require('cors');

const User = require('./models/User');

const app = express();
app.use(cors());
app.use(express.json());

mogoose.connect('mongodb://localhost:27017/crud', console.log("DB connected"));

app.post('/create', (req, res) => {
    User.create(req.body)
        .then(user => res.json(user))
        .catch(err => res.status(500).json('Error: ' + err));
});

app.get('/users', (req, res) => {
    User.find({})
        .then(users => res.json(users))
        .catch(err => res.status(500).json('Error: ' + err));
});

app.get('/getuser/:id', (req, res) => {
    const id = req.params.id;
    User.findById({_id: id})
        .then(users => res.json(users))
        .catch(err => res.status(500).json('Error: ' + err));
});

app.put('/update/:id', (req, res) => {
    const id = req.params.id;
    User.findByIdAndUpdate({_id: id},{name: req.body.name, email: req.body.email, phone: req.body.phone})
        .then(users => res.json(users))
        .catch(err => res.status(500).json('Error: ' + err));
});

// app.delete('/delete/:id', (req, res) => {
//     const id = req.params.id;
//     User.findByIdAndDelete(id)
//         .then((res) => res.json({message: "User deleted successfully",user: res}))
//         .catch(err => res.status(400).json('Error: ' + err));
// });

app.delete('/delete/:id', (req, res) => {
  const id = req.params.id; // ✅ get id from URL params

  User.findByIdAndDelete(id) // you can pass id directly
    .then((result) => {
      if (!result) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json({ message: "User deleted successfully", user: result });
    })
    .catch(err => res.status(500).json({ error: err.message }));
});

app.listen(3001, () => {
    console.log("Server is running on port 3001");
});

