import { uploadToCloudinary } from './src/services/upload.service.js';
import fs from 'fs';

(async () => {
  try {
    const buffer = Buffer.from('%PDF-1.4\n1 0 obj\n<<\n/Title (Test PDF)\n>>\nendobj\ntrailer\n<<\n/Root 1 0 R\n>>\n%%EOF', 'utf8');
    const result = await uploadToCloudinary(buffer, 'stratix-alliance/resumes');
    console.log('Upload success:', result);
  } catch (error) {
    console.error('Upload error:', error);
  }
})();
