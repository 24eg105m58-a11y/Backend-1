//create min-express app(serparate route)
import exp from "express";
export const userApp = exp.Router(); //replace app->userApp

//test data
let users = [];

//create api

//Route to handle GET request of client(http://localhost:1424/users)
userApp.get("/users", (req, res) => {
  //send resonse to client
  //read all users
  res.json({ message: "All users", payload: users });
});

userApp.get("/users/:id", (req, res) => {
  //get user id fromurl param
  let idOfUrl = Number(req.params.id);
  //find user
  let user = users.find((userObj) => userObj.id == idOfUrl);
  //if user not found
  if (user == undefined) {
    return res.json({ message: "user not found" });
  }
  //send res
  res.json({ message: "a user", payload: user });
});

//Route to handle POST request of client
userApp.post("/users", (req, res) => {
  //get user from client
  const newUser = req.body;
  //push user into users
  users.push(newUser);
  //send req
  res.json({ message: "User Created" });
});

//Route to handle PUT request of client
userApp.put("/users", (req, res) => {
  //get modified user from client
  let modifiedUser = req.body;

  //get index of exixting user in users array
  let index = users.findIndex((userObj) => userObj.id == modifiedUser.id);
  //if user not found
  if (index == -1) {
    return res.json({ message: "User not found" });
  }
  //update user with index
  users.splice(index, 1, modifiedUser);
  //send response
  res.json({ message: "User Updated" });
});

//Route to handle DELETE request of client
userApp.delete("/users/:id", (req, res) => {
  //get id of user from url parameter
  let idOfUrl = Number(req.params.id);

  //find index of user
  let index = users.findIndex((userObj) => userObj == idOfUrl);

  //if user not found
  if (index == -1) {
    return res.json({ message: "User not found" });
  }
  //delete user by index
  users.splice(index, 1);
  //send response
  res.json({ message: "User Removed" });
});
