const cloudinary = require("cloudinary").v2;

const hasCloudinaryConfig =
    process.env.CLOUD_NAME && process.env.API_KEY && process.env.API_SECRET;

if (!hasCloudinaryConfig) {
    console.warn("Cloudinary env variables missing (CLOUD_NAME / API_KEY / API_SECRET). Image uploads will be disabled.");
} else {
    cloudinary.config({
        cloud_name: process.env.CLOUD_NAME,
        api_key: process.env.API_KEY,
        api_secret: process.env.API_SECRET
    });
}

cloudinary.isConfigured = Boolean(hasCloudinaryConfig);

module.exports = cloudinary;