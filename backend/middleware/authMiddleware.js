const jwt = require('jsonwebtoken');
const User = require('../models/User'); // adjust the path if needed

exports.protect = async (req, res, next) => {
  // Extract token from Authorization header
  const token = req.headers.authorization && req.headers.authorization.split(' ')[1];
  
  // Check if token exists
  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }

  try {
    // Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find user by decoded ID and exclude password field
    req.user = await User.findById(decoded.id).select('-password');
    
    // Proceed to next middleware
    next();
  } catch (err) {
    // Token verification failed
    console.error(err); // Optionally log the error for debugging purposes
    return res.status(401).json({ message: "Not authorized, token failed" });
  }
};
