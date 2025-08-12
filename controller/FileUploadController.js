const File = require('../models/File');
const cloudinary = require("cloudinary").v2;

exports.localFileUpload = async (req, res) => {
    try {
        const file = req.files.file;
        console.log("File received:", file);
        let path = __dirname + "/files/" + Date.now() + `.${file.name.split(".")[1]}`;

        file.mv(path, (err) => {
            console.log(err);
        });
        res.json({
            success: true,
            message: "File uploaded successfully",

        })
    }
    catch (error) {
        console.error("Error in localFileUpload:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

function isFileTypeSupported(type, supportedFormats) {
    return supportedFormats.includes(type);
}

async function uploadFileToCloudinary(file, folder) {
    const options = { folder }

    return await cloudinary.uploader.upload(file.tempFilePath, options);


}

exports.imageUpload = async (req, res) => {
    try {
        const { name, tags, email } = req.body;
        console.log("Received data:", { name, tags, email });
        const file = req.files.imageFile;


        console.log("File received:", file);

        const supportedFormats = ['jpeg', 'png', 'jpg'];

        const fileType = file.name.split('.')[1].toLowerCase();
        console.log(fileType);

        if (!isFileTypeSupported(fileType, supportedFormats)) {
            return res.status(400).json({ message: "Unsupported file format" });
        }
        console.log("uploading to cloudinary");
        const response = await uploadFileToCloudinary(file, "uploads");
        console.log(response);

        const filedata = await File.create({
            Name: file.name,
            tags,
            email,
            imageurl: response.secure_url
        });

        res.json({
            success: true,
            imageurl: response.secure_url,
            message: "Image uploaded successfully"

        });
    }
    catch (error) {
        console.error("Error in imageUpload:", error);
        res.status(500).json({ message: error.message || "Internal Server Error" });
    }
}