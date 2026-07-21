import { getOpenAIClient } from "../../lib/openai";
import { extractPdfText } from "../../lib/pdfParser";

function buildPrompt({ user, resumeText }) {
  return `You are analyzing a student's resume for a career platform. Use the user's profile and resume text to generate a concise Career Profile in valid JSON only.

User profile:
- Name: ${user?.name || "Unknown"}
- University: ${user?.university || "Unknown"}
- Major: ${user?.major || "Unknown"}
- Graduation Year: ${user?.graduationYear || "Unknown"}
- Career Interest: ${user?.careerInterest || "Unknown"}

Resume text:
${resumeText}

Return exactly this JSON shape:
{
  "education":"",
  "major":"",
  "skills":[],
  "experiences":[],
  "leadership":"",
  "strengths":[],
  "areas_to_improve":[],
  "recommended_careers":[
    {
      "title":"",
      "match":"",
      "reason":""
    }
  ]
}`;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { user, resume } = req.body || {};

    if (!resume?.resumeId || !resume?.url) {
      return res.status(400).json({ error: "Resume not found." });
    }

    const resumeText = await extractPdfText(resume.url);

    const client = getOpenAIClient();
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "Return valid JSON only. Do not include markdown or code fences.",
        },
        {
          role: "user",
          content: buildPrompt({ user, resumeText }),
        },
      ],
      temperature: 0.3,
    });

    const content = response.choices?.[0]?.message?.content || "";
    const profile = JSON.parse(content);

    return res.status(200).json({ profile });
  } catch (error) {
    return res.status(500).json({ error: error.message || "Failed to generate profile." });
  }
}
