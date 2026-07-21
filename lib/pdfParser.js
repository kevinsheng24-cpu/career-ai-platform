import pdfParse from "pdf-parse";

export async function extractPdfText(input) {
  let buffer = input;

  if (typeof input === "string") {
    const response = await fetch(input);
    buffer = Buffer.from(await response.arrayBuffer());
  }

  const result = await pdfParse(buffer);
  return (result.text || "").trim();
}
