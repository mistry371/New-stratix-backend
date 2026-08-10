import fs from 'fs';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../../.env') });

import Service from '../src/models/Service.js';

function parseDataFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Remove the import from 'lucide-react'
  content = content.replace(/import\s+\{.*\}\s+from\s+'lucide-react';/gs, '');
  
  // Replace unquoted icon names: icon: Code2 -> icon: "Code2"
  content = content.replace(/icon:\s*([A-Z][a-zA-Z0-9]*)/g, 'icon: "$1"');
  
  // Replace export const xyzData = -> return
  content = content.replace(/export\s+const\s+[a-zA-Z0-9_]+\s*=\s*/, 'return ');
  
  // Evaluate the code to get the JS object
  try {
    const fn = new Function(content);
    return fn();
  } catch (err) {
    console.error('Error parsing file:', filePath, err);
    return null;
  }
}

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const techFile = path.join(__dirname, '../../client/src/data/services/technologyData.js');
    const marketingFile = path.join(__dirname, '../../client/src/data/services/marketingData.js');
    
    const techData = parseDataFile(techFile);
    const marketingData = parseDataFile(marketingFile);
    
    if (!techData || !marketingData) {
      console.log('Failed to parse data');
      process.exit(1);
    }
    
    const allServices = { ...techData, ...marketingData };

    console.log(`Found ${Object.keys(allServices).length} services. Seeding...`);

    for (const key of Object.keys(allServices)) {
      const data = allServices[key];
      
      const newService = {
        title: data.title,
        slug: data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        subtitle: data.subtitle,
        category: data.category,
        accentColor: data.accentColor,
        heroDescription: data.heroDescription,
        desc: data.heroDescription, // use heroDescription as desc
        tagline: data.subtitle,
        overview: data.overview,
        challenges: data.challenges,
        solution: data.solution,
        benefits: data.benefits,
        methodology: data.methodology,
        technologies: data.technologies,
        portfolio: data.portfolio,
        industries: data.industries,
        whyUs: data.whyUs,
        engagement: data.engagement,
        testimonials: data.testimonials,
        faqs: data.faqs,
        related: data.related,
        isPublished: true,
        order: 0 // Will fix order manually if needed
      };
      
      await Service.findOneAndUpdate(
        { title: data.title }, 
        newService, 
        { upsert: true, new: true, runValidators: true }
      );
      console.log(`Saved: ${data.title}`);
    }

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
}

seed();
