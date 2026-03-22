export async function extractTextFromFile(file: File): Promise<string> {
  const type = file.type;
  const name = file.name.toLowerCase();

  // Plain text files
  if (type.startsWith('text/') || name.endsWith('.txt') || name.endsWith('.md')) {
    const text = await file.text();
    return validateExtractedText(text, name);
  }

  // PDF files
  if (type === 'application/pdf' || name.endsWith('.pdf')) {
    const text = await extractFromPDF(file);
    return validateExtractedText(text, name);
  }

  // For images, we can't do OCR client-side without heavy libraries
  if (type.startsWith('image/')) {
    return '[Image uploaded — OCR not available in browser. Text analysis limited to user answers.]';
  }

  // Fallback: try reading as text
  try {
    const text = await file.text();
    return validateExtractedText(text, name);
  } catch {
    return '[Unable to read file contents]';
  }
}

function validateExtractedText(text: string, filename: string): string {
  const trimmed = text.trim();
  if (!trimmed) {
    console.warn(`[InternSheld] Empty text extracted from: ${filename}`);
    return '';
  }
  if (trimmed.length < 20) {
    console.warn(`[InternSheld] Very short text (${trimmed.length} chars) from: ${filename}`);
  }
  console.log(`[InternSheld] Extracted ${trimmed.length} chars from: ${filename}`);
  return trimmed;
}

async function extractFromPDF(file: File): Promise<string> {
  try {
    const pdfjsLib = await import('pdfjs-dist');
    
    // Set worker source
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    
    const textParts: string[] = [];
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const pageText = content.items
        .map((item: any) => item.str)
        .join(' ');
      textParts.push(pageText);
    }
    
    const result = textParts.join('\n').trim();
    console.log(`[InternSheld] PDF parsed: ${pdf.numPages} pages, ${result.length} chars`);
    return result;
  } catch (err) {
    console.error('[InternSheld] PDF parsing failed:', err);
    return '';
  }
}
