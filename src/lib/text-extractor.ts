export async function extractTextFromFile(file: File): Promise<string> {
  const type = file.type;
  const name = file.name.toLowerCase();

  // Plain text files
  if (type.startsWith('text/') || name.endsWith('.txt') || name.endsWith('.md')) {
    return await file.text();
  }

  // PDF files
  if (type === 'application/pdf' || name.endsWith('.pdf')) {
    return await extractFromPDF(file);
  }

  // For images, we can't do OCR client-side without heavy libraries
  if (type.startsWith('image/')) {
    return '[Image uploaded — OCR not available in browser. Text analysis limited to user answers.]';
  }

  return await file.text();
}

async function extractFromPDF(file: File): Promise<string> {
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
  
  return textParts.join('\n');
}
