const express = require('express');
const app = express();
 
app.use(express.json())
 
//read
 
let friends = [
  { name: 'nandhini', email: 'nandhini@example.com' },
  { name: 'anu', email: 'anu@example.com' },
  { name: 'ranjani', email: 'ranjani@example.com' },
  { name: 'abi', email: 'abi@example.com' }
];

 
function isValidName(name) {
  const nameRegex = /^[A-Za-z\s]+$/;
  return nameRegex.test(name);
}
 
 
app.get('/friends', (req, res) => {
  res.status(200).json({
    message:"list of names",
    friends:friends
  });
});
 
//create
 
 
app.post('/friends', (req, res) => {
  const { name } = req.body;
 
  if (!name || typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ message: "Name is required and must be a valid string" });
  }
 
  if (!isValidName(name)) {
    return res.status(400).json({ message: "Name must contain only alphabets and spaces" });
  }
 
  friends.push(name.trim());
 
  res.status(201).json({
    message: "Friend added successfully",
    friends: friends
  });
});
 
 
//update
 
app.put('/friends/:oldName', (req, res) => {
  const oldName = req.params.oldName;
  const { name: newName } = req.body;
 
  const index = friends.findIndex(friend => friend.toLowerCase() === oldName.toLowerCase());
 
  if (index === -1) {
    return res.status(404).json({ message: "Friend not found" });
  }
 
  if (!newName || typeof newName !== 'string' || newName.trim() === '') {
    return res.status(400).json({ message: "New name is required annd must be a valid string "});
  }
 
  if(!isValidName(newName)){
    return res.status(400).json({message:"name must contain only alphabetes and spaces "});
  }
 
  friends[index] = newName.trim();
 
  res.status(200).json({
    message: "Friend name updated successfully",
    friends: friends
  });
});
 
  //delete
  app.delete('/friends/:name', (req, res) => {
  const name = req.params.name;
  const index = friends.findIndex(friend => friend.toLowerCase() === name.toLowerCase());
 
  if (index === -1) {
    return res.status(404).json({ message: "Friend not found" });
  }
 
  friends.splice(index, 1);
 
  res.status(200).json({
    message: "Friend deleted successfully",
    friends: friends
  });
});
 
 
//server
const port=5001;
app.listen(port, ()=>{
    console.log("server started in port number. " + port );
});
 
 
 
 