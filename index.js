// const express = require('express');
// const app = express();
// const path = require('path');
// const cors = require('cors');

// app.use(express.json());
// app.use(express.urlencoded({extended:true}));
// app.use(express.static(path.join(__dirname,'public')));
// app.use(cors());

// app.set('view engine','ejs');
// app.get("/",function(req,res){
//     res.render("index");
// });

// // Form submission API endpoint
// app.post('/api/contact', (req, res) => {
//     const { name, email, message } = req.body;
    
//     // Yahan aap data ko database me save kar sakte hain
//     console.log("New Form Submission Received:");
//     console.log(`Name: ${name}`);
//     console.log(`Email: ${email}`);
//     console.log(`Message: ${message}`);

//     res.status(200).json({ success: true, message: "Data received successfully!" });
// });

// app.listen(3000);


const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname,'public')));


// JSON file ka path define karein
const filePath = path.join(__dirname, 'data.json');

app.set('view engine','ejs');
app.get("/",function(req,res){
    res.render("index");
});
app.get("/about",function(req,res){
  res.render("about");
});
app.get("/gallery",(req,res)=>{
  res.render("gallery");
});
app.get("/contact",function(req,res){
  res.render("contact");
});

// API Endpoint for Contact Form
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  // Form input validation
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'All fields are required' });
  }

  // Naya Submission Object
  const newSubmission = {
    id: Date.now(),
    name,
    email,
    message,
    timestamp: new Date().toISOString()
  };

  // 1. Check karein ki data.json pehle se exist karti hai ya nahi
  fs.readFile(filePath, 'utf8', (err, fileData) => {
    let submissions = [];

    if (!err && fileData) {
      try {
        submissions = JSON.parse(fileData);
      } catch (parseErr) {
        console.error('Error parsing JSON:', parseErr);
        submissions = [];
      }
    }

    // 2. Naya submission array me add karein
    submissions.push(newSubmission);

    // 3. Updated array ko data.json file me write karein
    fs.writeFile(filePath, JSON.stringify(submissions, null, 2), 'utf8', (writeErr) => {
      if (writeErr) {
        console.error('File writing error:', writeErr);
        return res.status(500).json({ success: false, message: 'Failed to save data' });
      }

      res.status(200).json({
        success: true,
        message: 'Data successfully saved to data.json file!'
      });
    });
  });
});

// Server Start on Port 3000
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});