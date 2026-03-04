import fs from 'fs';
import path from 'path';

export async function saveBase64File(base64Data: string, defaultExt: string): Promise<string> {
  const [mimePart] = base64Data.split(';');
  const mime = mimePart.split(':')[1];
  let extension = defaultExt;

  if (mime === 'application/pdf') extension = 'pdf';
  else if (mime === 'application/msword') extension = 'doc';
  else if (mime === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') extension = 'docx';
  else if (mime === 'application/zip') extension = 'zip';
  else if (mime === 'application/x-zip-compressed') extension = 'zip';
  // Add more mime types as needed

  const base64 = base64Data.split(',')[1];
  const buffer = Buffer.from(base64, 'base64');
  const fileName = `${Date.now()}.${extension}`;
  const filePath = path.join(process.cwd(), 'public', 'uploads', fileName);

  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  fs.writeFileSync(filePath, buffer);
  return `/uploads/${fileName}`;
}
