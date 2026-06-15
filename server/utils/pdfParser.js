/**
 * Fail-safe text extraction utility.
 * Binary stream array layers-la irunthu readable strings matrum thin-out panni edukum.
 */
export const extractTextFromPDF = async (fileBuffer) => {
  try {
    if (!fileBuffer || fileBuffer.length === 0) {
      throw new Error("Empty raw file buffer stream passed inside utility.");
    }

    // Direct byte-buffer decoding filter logic
    const base64String = fileBuffer.toString('base64');
    const rawText = Buffer.from(base64String, 'base64').toString('utf-8');

    // Clean control characters and normalize spaces
    let cleanedText = rawText
      .replace(/[^\x20-\x7E\n\t]/g, ' ')  // Readable non-binary ascii text values matrum allow pannum
      .replace(/\s+/g, ' ')               // Double spaces gaps lines clear pannum
      .trim();

    // Verification checkpoint if it extracts absolutely nothing
    if (cleanedText.length < 10) {
      // Direct raw text buffer encoding fallback
      cleanedText = fileBuffer.toString('ascii').replace(/[^\x20-\x7E\n\t]/g, ' ');
    }

    return cleanedText;
  } catch (error) {
    console.error("❌ PDF Parsing Utility Error:", error);
    throw new Error(`Failed to extract text from PDF document: ${error.message}`);
  }
};