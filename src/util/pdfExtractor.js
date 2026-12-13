
import * as pdfjsLib from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker.mjs?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

export const extractPDFText = async (file) => {
  let extractedText = "";

  try {
  const arrayBuffer = await file.arrayBuffer();

  const pdf = await pdfjsLib.getDocument({
    data: new Uint8Array(arrayBuffer),
  }).promise;


  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
    const page = await pdf.getPage(pageNumber);
    const textContent = await page.getTextContent();

    const lines = [];

    textContent.items.forEach((item) => {
      if (!("str" in item) || !item.str.trim()) return;

      const x = item.transform[4];
      const y = item.transform[5];

      let line = lines.find(
        (entry) => Math.abs(entry.y - y) < 2
      );

      if (!line) {
        line = { y, items: [] };
        lines.push(line);
      }

      line.items.push({ x, text: item.str });
    });

    const pageText = lines
      .sort((a, b) => b.y - a.y)
      .map((line) =>
        line.items
          .sort((a, b) => a.x - b.x)
          .map((item) => item.text)
          .join(" ")
      )
      .join("\n");

    extractedText += pageText + "\n";
  }

  if (!extractedText.trim()) {
    throw new Error("No readable text found in this PDF.");
  }

  return extractedText.trim();
  }
  catch (error) {
  console.error("PDF Extraction Error:", error);

  throw new Error(
    error.message || "Unable to extract PDF text."
  );
}
};