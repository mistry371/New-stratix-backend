import fs from 'fs';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../.env') });

import Portfolio from '../src/models/Portfolio.js';

async function seedPortfolio() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const portfolioFile = path.join(__dirname, '../../client/src/data/portfolioData.js');
    let content = fs.readFileSync(portfolioFile, 'utf8');

    // Extract the array from the export statement
    const match = content.match(/export const portfolioData = (\[[\s\S]*?\]);/);
    if (!match) {
      throw new Error('Could not find portfolioData array in the file');
    }

    const portfolioData = eval(match[1]); // Evaluate the array string to JS object array

    // Clear existing portfolios
    await Portfolio.deleteMany({});
    
    let inserted = 0;
    let updated = 0;

    for (const data of portfolioData) {
      const slug = data.id || data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      const newPortfolio = {
        title: `${data.title} ${data.id.split('-')[1] || ''}`.trim(),
        slug: data.id,
        category: data.category,
        image: data.image || data.imageUrl,
        content: `Proof for ${data.category}`,
        client: 'Confidential Client',
        results: {
          metric1: { label: 'Increase', value: '+X%' }
        },
        isActive: true,
      };

      await Portfolio.create(newPortfolio);
      inserted++;
    }

    console.log(`Portfolio seeding completed! Inserted: ${inserted}, Updated: ${updated}`);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding portfolio data:', error);
    process.exit(1);
  }
}

seedPortfolio();
