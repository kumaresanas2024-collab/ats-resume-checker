// nlpCheck.js
const nlp = require("compromise");

function detectSections(text) {
  const doc = nlp(text);

  // Normalize text to lowercase for matching
  const lowerText = text.toLowerCase();

  const sections = {
    education: /(education|academic background|studies)/i.test(lowerText),
    experience: /(experience|work history|employment|professional background)/i.test(lowerText),
    skills: /(skills|technical expertise|competencies|abilities)/i.test(lowerText),
    certifications: /(certifications|licenses|credentials)/i.test(lowerText),
  };

  return sections;
}

module.exports = detectSections;
