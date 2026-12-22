const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  AWS_ACCESS_KEY_ID: "AKIAQ7X5K2M4P6R3T2W6",
});

module.exports = cloudinary;
