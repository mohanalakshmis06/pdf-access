import express from "express";
import multer from "multer";
import cors from "cors";
import fs from "fs";
import axios from "axios";

const app = express();
const port = 5000;

// Enable CORS for frontend connection
app.use(cors());
app.use(express.json());

// Configure file upload
const upload = multer({ dest: "uploads/" });

// Your PREP API credentials
const PREP_API_ID = "prepapi_8ZA4EKLSK8";
const PREP_API_KEY = "XQA3P2CJ1X68ZEUD4O1F0M";

// Default route (just to confirm backend is running)
app.get("/", (req, res) => {
  res.send("✅ Backend is running!");
});

// Route to handle PDF upload and accessibility check
app.post("/upload", upload.single("pdf"), async (req, res) => {
  try {
    const pdfPath = req.file.path;

    // Step 1: Read file
    const fileBuffer = fs.readFileSync(pdfPath);

    // Step 2: Send to PREP PDF API for checking
    const response = await axios.post(
      "https://api.preppdf.com/v1/checker", // PREP Document Checker endpoint
      fileBuffer,
      {
        headers: {
          "Content-Type": "application/pdf",
          "x-api-id": PREP_API_ID,
          "x-api-key": PREP_API_KEY,
        },
      }
    );

    // Step 3: Send result back to frontend
    res.json(response.data);
  } catch (error) {
    console.error("Error checking PDF:", error.message);
    res.status(500).json({ error: "Failed to analyze PDF" });
  }
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});
