// sampleResume.js
const express = require("express");
const { Document, Packer, Paragraph, TextRun } = require("docx");

const router = express.Router();

router.get("/download-sample", async (req, res) => {
  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 }, // A4 size in twips
            margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }, // 1 inch margins
          },
        },
        children: [
          new Paragraph({
            children: [new TextRun({ text: "John Doe", bold: true, size: 32 })],
          }),
          new Paragraph("Phone: (123) 456-7890 | Email: john.doe@email.com"),
          new Paragraph("LinkedIn: linkedin.com/in/johndoe | Location: City, State"),
          new Paragraph(""),

          new Paragraph({ text: "PROFESSIONAL SUMMARY", bold: true }),
          new Paragraph("Results-driven professional with 5+ years of experience in software development and project management."),

          new Paragraph({ text: "WORK EXPERIENCE", bold: true }),
          new Paragraph("Software Engineer | ABC Corp | 2018 – Present"),
          new Paragraph("- Developed scalable web applications using React and Node.js."),
          new Paragraph("- Collaborated with cross-functional teams to deliver projects on time."),
          new Paragraph(""),

          new Paragraph("Junior Developer | XYZ Ltd | 2015 – 2018"),
          new Paragraph("- Assisted in building internal tools for automation."),
          new Paragraph("- Maintained legacy systems and improved performance."),
          new Paragraph(""),

          new Paragraph({ text: "EDUCATION", bold: true }),
          new Paragraph("B.Sc. Computer Science | University of Example | 2015"),
          new Paragraph(""),

          new Paragraph({ text: "SKILLS", bold: true }),
          new Paragraph("JavaScript, React, Node.js, SQL, Git, Agile Methodologies"),
          new Paragraph(""),

          new Paragraph({ text: "CERTIFICATIONS", bold: true }),
          new Paragraph("Certified Scrum Master | Scrum Alliance | 2020"),
        ],
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);

  res.setHeader("Content-Disposition", "attachment; filename=ATS_Sample_Resume.docx");
  res.setHeader(
    "Content-Type",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  );
  res.send(buffer);
});

module.exports = router;
