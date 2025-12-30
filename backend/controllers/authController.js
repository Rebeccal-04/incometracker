const User = require('../models/User');
const jwt = require("jsonwebtoken");
const bcrypt = require('bcryptjs');
//Generate JWT token
const generateToken = (id) =>{
    return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn: "1h"});
};
//Register User
    exports.registerUser = async (req, res) =>{
    const {fullName, email, password, profileImageUrl}= req.body;
    
    //validation:check for missing values
    if(!fullName || !email || !password) {
        return res.status(400).json({message: "All fields are required"});
    }
    
    try{
        // Check if email already exists
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json ({message: "Email already in use"});
        }

        //Create the user
        const user = await User.create({
            fullName,
            email,
            password,
            profileImageUrl,
        });

        res.status(201).json({
            id:user._id,
            user,
            token:generateToken(user._id),
        });
      } catch (err) {
        res
        .status(500)
        .json({message: "Error registering user", error: err.message});
      }
    };

//Login User
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    // Find user by email
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    // Compare password
    if (!(await user.comparePassword(password))) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Generate JWT token
    const token = generateToken(user._id);

    // Return response with user and token
    res.status(200).json({
      id: user._id,
      user,
      token
    });

  } catch (err) {
    console.error("Error during login: ", err);
    res.status(500).json({ message: "Internal server error", error: err.message });
  }
};


//get User Info
exports.getUserInfo = async (req, res) => {
    try {
        // Debugging: Check if req.user is available
        console.log("req.user:", req.user);

        if (!req.user || !req.user.id) {
            return res.status(401).json({ message: "Unauthorized: Missing or invalid token" });
        }

        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json(user);
    } catch (err) {
        console.error("Error getting user info:", err); // Log the full error
        res.status(500).json({ message: "Internal server error", error: err.message });
    }
};

