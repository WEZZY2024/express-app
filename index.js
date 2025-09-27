const express = require("express");
const app = express();
const port = 3000;

app.use(express.json); // middleware to parse json data

let Users = [
  { id: 1, name: "wezzy ngulube" },
  { id: 2, name: "james ngulube" },
];
//Get - Retrieve all users
app.get("/users", (req, res) => {
  res.json(Users);
});

//Get - Retrieve a single user by Id
app.get("/users/:id", (req, res) => {
  res.json(Users);
});

//Post - Create a new user
app.post("/users", (req, res) => {
  const newUser = { id: Users.length + 1, ...req.body };
  Users.push(newUser);
  res.status(201).json(newUser);
});

//PUT - Update an existing user
app.put("/users/:id", (req, res) => {
  const user = Users.find((user) => user.id === parseInt(req.params.id));
  if (!user) return res.status(404).send("User not found");
  Object.assign(user, req.body);
  res.json(users);
});

//DELETE - Remove a user
app.delete("/users/:id", (req, res) => {
  Users = Users.filter((u) => u.id !== parseInt(req.params.id));
  res.status(204).send();
});

app.listen(port, () => {
  console.log(`server running on ${port}`);
});
