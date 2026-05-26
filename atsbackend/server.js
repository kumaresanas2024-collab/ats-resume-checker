const express = require("express");
const multer = require("multer");
const pdfParse = require("pdf-parse");
const docxParser = require("docx-parser");
const fs = require("fs");
const cors = require("cors");

const app = express();
const upload = multer({ dest: "uploads/" });
const detectSections = require("./nlpCheck");
// Enable CORS for all origins (development mode)
app.use(cors());
const sampleResume = require("./sampleResume");
app.use("/", sampleResume);

// OR restrict to your frontend origin
// app.use(cors({ origin: "http://localhost:5173" }));

app.post("/upload", upload.single("resume"), async (req, res) => {
    try {
        const filePath = req.file.path;
        let text = "";

        if (req.file.mimetype === "application/pdf") {
            const dataBuffer = fs.readFileSync(filePath);
            const data = await pdfParse(dataBuffer);
            text = data.text;
        } else if (
            req.file.mimetype ===
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
            req.file.mimetype === "application/msword"
        ) {
            text = await new Promise((resolve, reject) => {
                docxParser.parseDocx(filePath, (data) => resolve(data));
            });
        } else {
            return res.status(400).json({ error: "Unsupported file type" });
        }


       /*  const atsChecks = {
            hasEducation: /education/i.test(text),
            hasExperience: /experience/i.test(text),
            hasSkills: /skills/i.test(text),
            hasTablesOrGraphics: /table|image|graphic/i.test(text),
        }; */

        const atsChecks = detectSections(text);

        /* const isATSCompliant =
            atsChecks.hasEducation &&
            atsChecks.hasExperience &&
            atsChecks.hasSkills &&
            !atsChecks.hasTablesOrGraphics; */

            const isATSCompliant =
    atsChecks.education && atsChecks.experience && atsChecks.skills;

        res.json({ atsChecks, isATSCompliant });
    } catch (err) {
        res.status(500).json({ error: "Server error", details: err.message });
    }
});

app.listen(5000, () => console.log("Server running on port 5000"));
