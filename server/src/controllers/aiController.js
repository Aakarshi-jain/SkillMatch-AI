const Resume = require("../models/Resume");
const fs = require("fs");
const { PDFParse } = require("pdf-parse");

const analyzeResume = async (req, res) => {
  let parser;

  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        message: "Gemini API key is missing"
      });
    }

    const resume = await Resume.findOne({
      _id: req.params.resumeId,
      user: req.user.id
    });

    if (!resume) {
      return res.status(404).json({
        message: "Resume not found"
      });
    }

    const dataBuffer = fs.readFileSync(resume.filePath);
    parser = new PDFParse({ data: dataBuffer });

    const data = await parser.getText();
    const text = data.text;

    if (!text.trim()) {
      return res.status(400).json({
        message: "No readable text found in PDF"
      });
    }

    const { GoogleGenAI } = await import("@google/genai");

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `
Analyze this resume professionally.

Return ONLY valid JSON with these fields:
{
  "summary": "Short professional summary",
  "skills": ["skill1", "skill2"],
  "educationFound": true,
  "experienceFound": true,
  "strengths": ["strength1"],
  "improvements": ["improvement1"],
  "recommendedRoles": ["role1"]
}

Use only information supported by the resume.
Do not invent qualifications or experience.

Resume text:
${text.slice(0, 12000)}
`
    });

    const resultText = response.text
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    const analysis = JSON.parse(resultText);

    res.status(200).json({
      message: "AI resume analysis successful",
      analysis: {
        totalWords: text.trim().split(/\s+/).filter(Boolean).length,
        extractedText: text.slice(0, 3000),
        ...analysis
      }
    });

  } catch (error) {
    console.error("AI Resume Analysis Error:", error);

    res.status(500).json({
      message: "AI resume analysis failed",
      error: error.message
    });

  } finally {
    if (parser) {
      await parser.destroy().catch(() => {});
    }
  }
};

module.exports = { analyzeResume };