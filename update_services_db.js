import fs from 'fs';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: '../.env' }); // We will run this from server folder

import Service from './src/models/Service.js';

async function run() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const dataPath = path.resolve('../all_services.json');
    const rawData = fs.readFileSync(dataPath, 'utf8');
    const servicesData = JSON.parse(rawData);

    for (const sData of servicesData) {
      // Map 'id' to 'slug' because all_services.json uses 'id' instead of 'slug' for the identifier
      const slug = sData.slug || sData.id;
      
      const updateData = {
        title: sData.title,
        subtitle: sData.subtitle || '',
        category: sData.category || 'Technology',
        tagline: sData.tagline || '',
        desc: sData.heroDescription || sData.desc || '',
        accentColor: sData.accentColor || '#1F7A63',
        overview: sData.overview || {},
        challenges: sData.challenges || [],
        solution: sData.solution || {},
        benefits: sData.benefits || [],
        methodology: sData.methodology || [],
        technologies: sData.technologies || [],
        portfolio: sData.portfolio || [],
        industries: sData.industries || [],
        whyUs: sData.whyUs || [],
        engagement: sData.engagement || [],
        testimonials: sData.testimonials || [],
        faqs: sData.faqs || [],
        related: sData.related || [],
        isPublished: true
      };

      await Service.findOneAndUpdate(
        { slug: slug },
        { $set: updateData },
        { upsert: true, new: true }
      );
      console.log(`Updated service: ${slug}`);
    }

    console.log('All services updated successfully.');
  } catch (error) {
    console.error('Error updating services:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

run();
