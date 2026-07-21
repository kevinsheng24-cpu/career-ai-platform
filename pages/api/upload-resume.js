import formidable from "formidable";
import { upload } from "@vercel/blob/client";
import { randomUUID } from "crypto";

export const config = {
  api: {
    bodyParser: false,
  },
};

function parseForm(req) {
  const form = formidable({
    multiples: false,
    keepExtensions: true,
    maxFileSize: 10 * 1024 * 1024,
  });

  return new Promise((resolve, reject) => {
    form.parse(req, (error, fields, files) => {
      if (error) {
        reject(error);
        return;
      }
      resolve({ fields, files });
    });
  });
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    if (!process.env.BLOB_READ_WRITE_TOKEN) {
      return res.status(500).json({ error: "BLOB_READ_WRITE_TOKEN is not configured." });
    }

    const { files } = await parseForm(req);
    const uploadFile = files.file;
    const pdfFile = Array.isArray(uploadFile) ? uploadFile[0] : uploadFile;

    if (!pdfFile) {
      return res.status(400).json({ error: "PDF file is required." });
    }

    if (pdfFile.mimetype !== "application/pdf") {
      return res.status(400).json({ error: "Only PDF files are allowed." });
    }

    const resumeId = randomUUID();
    const originalName = pdfFile.originalFilename || "resume.pdf";

    const blob = await upload(`${resumeId}-${originalName}`, pdfFile.filepath, {
      access: "public",
      token: process.env.BLOB_READ_WRITE_TOKEN,
      contentType: "application/pdf",
    });

    const uploadedAt = new Date().toISOString();

    return res.status(200).json({
      resumeId,
      url: blob.url,
      fileName: originalName,
      uploadedAt,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message || "Failed to upload resume." });
  }
}
