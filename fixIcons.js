import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '.env') });

import Service from './src/models/Service.js';

async function updateIcons() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to DB');
    
    const iconMapping = {
      'Enterprise Web Development': 'Code2',
      'Mobile App Development': 'Smartphone',
      'AI & Automation': 'BrainCircuit',
      'UI/UX Design': 'Layout',
      'Cloud Solutions': 'Cloud',
      'Custom Software': 'Database',
      'E-Commerce Solutions': 'ShoppingCart',
      'Cybersecurity': 'ShieldCheck',
      'SEO & Organic Growth': 'Search',
      'Performance Marketing': 'TrendingUp',
      'Social Media Marketing': 'MessageSquare',
      'Content Marketing': 'BookOpen',
      'Email Marketing': 'Mail',
      'Conversion Rate Optimization': 'MousePointerClick',
      'Brand Strategy': 'Star',
      'Influencer Marketing': 'Users',
      'Marketing Analytics': 'BarChart'
    };

    for (const [title, icon] of Object.entries(iconMapping)) {
      const result = await Service.updateOne({ title }, { $set: { icon } });
      console.log('Updated', title, 'to', icon, 'Modified:', result.modifiedCount);
    }
    
    console.log('Done');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

updateIcons();
