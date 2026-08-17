import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import Admin from './models/Admin.js';
import Service from './models/Service.js';
import Team from './models/Team.js';
import Testimonial from './models/Testimonial.js';
import Blog from './models/Blog.js';
import FAQ from './models/FAQ.js';
import Career from './models/Career.js';
import SEO from './models/SEO.js';
import Setting from './models/Setting.js';

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const allServicesPath = path.resolve(__dirname, '../../all_services.json');
const rawServicesData = fs.readFileSync(allServicesPath, 'utf8');
const servicesData = JSON.parse(rawServicesData);

const services = servicesData.map((s, idx) => ({
  title: s.title,
  slug: s.slug || s.id,
  category: s.category || 'Technology',
  tagline: s.tagline || '',
  desc: s.heroDescription || s.desc || '',
  accentColor: s.accentColor || '#1F7A63',
  overview: s.overview || {},
  challenges: s.challenges || [],
  solution: s.solution || {},
  benefits: s.benefits || [],
  methodology: s.methodology || [],
  technologies: s.technologies || [],
  portfolio: s.portfolio || [],
  industries: s.industries || [],
  whyUs: s.whyUs || [],
  engagement: s.engagement || [],
  testimonials: s.testimonials || [],
  faqs: s.faqs || [],
  related: s.related || [],
  isPublished: true,
  order: idx + 1,
  isFeatured: idx < 5
}));

const services = [
  {
    "title": "Enterprise Web Development",
    "slug": "web-development",
    "category": "Technology",
    "tagline": "High-Performance Platforms",
    "desc": "We build scalable, blazing-fast web applications using modern microservices architectures designed to handle massive enterprise traffic and complex business logic.",
    "icon": "MonitorPlay",
    "features": [],
    "process": [],
    "results": [],
    "technologies": [
      {
        "category": "Frontend",
        "tools": [
          {
            "name": "React",
            "icon": "Code2"
          },
          {
            "name": "Next.js",
            "icon": "MonitorPlay"
          },
          {
            "name": "Vue.js",
            "icon": "Code2"
          },
          {
            "name": "Tailwind CSS",
            "icon": "Layout"
          }
        ]
      },
      {
        "category": "Backend",
        "tools": [
          {
            "name": "Node.js",
            "icon": "Server"
          },
          {
            "name": "Express",
            "icon": "Server"
          },
          {
            "name": "Python",
            "icon": "Code2"
          },
          {
            "name": "Django",
            "icon": "Server"
          }
        ]
      },
      {
        "category": "Database",
        "tools": [
          {
            "name": "PostgreSQL",
            "icon": "Database"
          },
          {
            "name": "MongoDB",
            "icon": "Database"
          },
          {
            "name": "Redis",
            "icon": "Database"
          }
        ]
      },
      {
        "category": "DevOps & Cloud",
        "tools": [
          {
            "name": "AWS",
            "icon": "Cloud"
          },
          {
            "name": "Docker",
            "icon": "Server"
          },
          {
            "name": "Kubernetes",
            "icon": "Workflow"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Do you use templates like WordPress?",
        "a": "No. We engineer bespoke, high-performance web applications using modern stacks like React and Node.js. We do not rely on bloated CMS templates."
      },
      {
        "q": "How do you handle security?",
        "a": "We employ military-grade encryption, strict IAM policies, and regular penetration testing. Security is baked into the architecture from day one."
      },
      {
        "q": "Will we own the source code?",
        "a": "Absolutely. Upon project completion, 100% of the intellectual property and source code is transferred to your organization."
      }
    ],
    "isPublished": true,
    "order": 1,
    "isFeatured": true
  },
  {
    "title": "Mobile App Development",
    "slug": "mobile-app-development",
    "category": "Technology",
    "tagline": "Native & Cross-Platform",
    "desc": "Engage your users wherever they are with intuitive, high-performance mobile experiences engineered for iOS and Android ecosystems.",
    "icon": "MonitorPlay",
    "features": [],
    "process": [],
    "results": [],
    "technologies": [
      {
        "category": "Frameworks",
        "tools": [
          {
            "name": "React Native",
            "icon": "Smartphone"
          },
          {
            "name": "Flutter",
            "icon": "Smartphone"
          },
          {
            "name": "Swift",
            "icon": "Code2"
          },
          {
            "name": "Kotlin",
            "icon": "Code2"
          }
        ]
      },
      {
        "category": "Backend/BaaS",
        "tools": [
          {
            "name": "Firebase",
            "icon": "Cloud"
          },
          {
            "name": "AWS Amplify",
            "icon": "Cloud"
          },
          {
            "name": "Node.js",
            "icon": "Server"
          }
        ]
      },
      {
        "category": "Testing & Deployment",
        "tools": [
          {
            "name": "TestFlight",
            "icon": "CheckCircle2"
          },
          {
            "name": "App Store Connect",
            "icon": "Cloud"
          },
          {
            "name": "Google Play Console",
            "icon": "Cloud"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Should I choose Native or React Native?",
        "a": "It depends on your requirements. React Native is excellent for most apps, reducing cost and time. Native is required for heavy graphics or deep hardware integration."
      },
      {
        "q": "Do you help with App Store submission?",
        "a": "Yes. We handle the entire compliance, review, and submission process for both Apple and Google."
      }
    ],
    "isPublished": true,
    "order": 2,
    "isFeatured": true
  },
  {
    "title": "AI & Automation",
    "slug": "ai-automation",
    "category": "Technology",
    "tagline": "Intelligent Systems",
    "desc": "Deploy production-grade AI systems that reduce operational costs, eliminate human error, and unlock entirely new revenue streams.",
    "icon": "MonitorPlay",
    "features": [],
    "process": [],
    "results": [],
    "technologies": [
      {
        "category": "AI Models",
        "tools": [
          {
            "name": "OpenAI GPT-4",
            "icon": "BrainCircuit"
          },
          {
            "name": "Claude 3",
            "icon": "BrainCircuit"
          },
          {
            "name": "Llama 3",
            "icon": "BrainCircuit"
          }
        ]
      },
      {
        "category": "Frameworks",
        "tools": [
          {
            "name": "LangChain",
            "icon": "Workflow"
          },
          {
            "name": "TensorFlow",
            "icon": "Cpu"
          },
          {
            "name": "PyTorch",
            "icon": "BrainCircuit"
          }
        ]
      },
      {
        "category": "Data & Cloud",
        "tools": [
          {
            "name": "Pinecone (Vector DB)",
            "icon": "Database"
          },
          {
            "name": "AWS SageMaker",
            "icon": "Cloud"
          },
          {
            "name": "Python",
            "icon": "Code2"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Is my company data safe with AI?",
        "a": "Yes. We deploy private, isolated instances of LLMs or train open-source models on your own servers. Your data is never used to train public models."
      },
      {
        "q": "How quickly can we see ROI?",
        "a": "Workflow automations typically show measurable ROI within 30 days of deployment. Complex predictive models take 3-6 months to mature."
      }
    ],
    "isPublished": true,
    "order": 3,
    "isFeatured": true
  },
  {
    "title": "UI/UX Design",
    "slug": "ui-ux-design",
    "category": "Technology",
    "tagline": "Conversion-Focused Experiences",
    "desc": "We blend behavioral psychology with stunning aesthetics to design interfaces that dramatically reduce friction and increase user retention.",
    "icon": "MonitorPlay",
    "features": [],
    "process": [],
    "results": [],
    "technologies": [
      {
        "category": "Design Tools",
        "tools": [
          {
            "name": "Figma",
            "icon": "PenTool"
          },
          {
            "name": "Adobe XD",
            "icon": "Layout"
          },
          {
            "name": "Sketch",
            "icon": "Layout"
          }
        ]
      },
      {
        "category": "Prototyping",
        "tools": [
          {
            "name": "Framer",
            "icon": "MonitorPlay"
          },
          {
            "name": "InVision",
            "icon": "MonitorPlay"
          },
          {
            "name": "ProtoPie",
            "icon": "Smartphone"
          }
        ]
      },
      {
        "category": "Research & Testing",
        "tools": [
          {
            "name": "Hotjar",
            "icon": "Eye"
          },
          {
            "name": "Maze",
            "icon": "Target"
          },
          {
            "name": "Miro",
            "icon": "Layout"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Do you also build the designs?",
        "a": "Yes, we offer full-stack development, ensuring the final product matches the design exactly."
      }
    ],
    "isPublished": true,
    "order": 4,
    "isFeatured": true
  },
  {
    "title": "Cloud Solutions",
    "slug": "cloud-solutions",
    "category": "Technology",
    "tagline": "Scalable Infrastructure",
    "desc": "Future-proof your infrastructure with auto-scaling cloud environments, CI/CD pipelines, and zero-downtime deployment strategies.",
    "icon": "MonitorPlay",
    "features": [],
    "process": [],
    "results": [],
    "technologies": [
      {
        "category": "Cloud Providers",
        "tools": [
          {
            "name": "AWS",
            "icon": "Cloud"
          },
          {
            "name": "Google Cloud (GCP)",
            "icon": "Cloud"
          },
          {
            "name": "Microsoft Azure",
            "icon": "Cloud"
          }
        ]
      },
      {
        "category": "Containerization",
        "tools": [
          {
            "name": "Docker",
            "icon": "Server"
          },
          {
            "name": "Kubernetes",
            "icon": "Workflow"
          }
        ]
      },
      {
        "category": "Infrastructure as Code",
        "tools": [
          {
            "name": "Terraform",
            "icon": "Code2"
          },
          {
            "name": "Ansible",
            "icon": "Workflow"
          },
          {
            "name": "AWS CloudFormation",
            "icon": "Cloud"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Will migration disrupt our service?",
        "a": "No, we use blue-green deployments for zero-downtime migrations."
      }
    ],
    "isPublished": true,
    "order": 5,
    "isFeatured": true
  },
  {
    "title": "Custom Software",
    "slug": "custom-software",
    "category": "Technology",
    "tagline": "Bespoke Solutions",
    "desc": "When off-the-shelf software fails, we engineer bespoke software solutions perfectly tailored to your unique operational workflows.",
    "icon": "MonitorPlay",
    "features": [],
    "process": [],
    "results": [],
    "technologies": [
      {
        "category": "Frontend",
        "tools": [
          {
            "name": "React",
            "icon": "Code2"
          },
          {
            "name": "Angular",
            "icon": "MonitorPlay"
          },
          {
            "name": "Vue.js",
            "icon": "Layout"
          }
        ]
      },
      {
        "category": "Backend",
        "tools": [
          {
            "name": "Node.js",
            "icon": "Server"
          },
          {
            "name": "Python",
            "icon": "Code2"
          },
          {
            "name": "Java",
            "icon": "Server"
          },
          {
            "name": "Go",
            "icon": "Cpu"
          }
        ]
      },
      {
        "category": "Database & Architecture",
        "tools": [
          {
            "name": "GraphQL",
            "icon": "Database"
          },
          {
            "name": "MongoDB",
            "icon": "Database"
          },
          {
            "name": "PostgreSQL",
            "icon": "Database"
          },
          {
            "name": "Microservices",
            "icon": "Workflow"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Who owns the code?",
        "a": "You do. 100%."
      }
    ],
    "isPublished": true,
    "order": 6,
    "isFeatured": true
  },
  {
    "title": "E-Commerce Solutions",
    "slug": "ecommerce",
    "category": "Technology",
    "tagline": "High-Converting Storefronts",
    "desc": "Architecting robust, lightning-fast e-commerce platforms designed to maximize conversions, handle massive inventory, and scale globally.",
    "icon": "MonitorPlay",
    "features": [],
    "process": [],
    "results": [],
    "technologies": [
      {
        "category": "Platforms",
        "tools": [
          {
            "name": "Shopify Plus",
            "icon": "ShoppingCart"
          },
          {
            "name": "WooCommerce",
            "icon": "ShoppingCart"
          },
          {
            "name": "Magento",
            "icon": "ShoppingCart"
          }
        ]
      },
      {
        "category": "Headless Commerce",
        "tools": [
          {
            "name": "Next.js",
            "icon": "Code2"
          },
          {
            "name": "Gatsby",
            "icon": "Code2"
          },
          {
            "name": "Sanity CMS",
            "icon": "Database"
          }
        ]
      },
      {
        "category": "Integrations",
        "tools": [
          {
            "name": "Stripe",
            "icon": "Lock"
          },
          {
            "name": "Algolia",
            "icon": "Search"
          },
          {
            "name": "Klaviyo",
            "icon": "Mail"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Do you do Headless Shopify?",
        "a": "Yes, it is our specialty."
      }
    ],
    "isPublished": true,
    "order": 7,
    "isFeatured": false
  },
  {
    "title": "Cybersecurity",
    "slug": "cybersecurity",
    "category": "Technology",
    "tagline": "Enterprise Protection",
    "desc": "Enterprise-grade security protocols, penetration testing, and compliance architectures to protect your most sensitive data from modern threats.",
    "icon": "MonitorPlay",
    "features": [],
    "process": [],
    "results": [],
    "technologies": [
      {
        "category": "Security Monitoring",
        "tools": [
          {
            "name": "Datadog",
            "icon": "Eye"
          },
          {
            "name": "Splunk",
            "icon": "BarChart"
          },
          {
            "name": "CrowdStrike",
            "icon": "ShieldCheck"
          }
        ]
      },
      {
        "category": "Identity & Access",
        "tools": [
          {
            "name": "Auth0",
            "icon": "Lock"
          },
          {
            "name": "Okta",
            "icon": "Lock"
          },
          {
            "name": "AWS IAM",
            "icon": "Cloud"
          }
        ]
      },
      {
        "category": "Infrastructure Protection",
        "tools": [
          {
            "name": "Cloudflare",
            "icon": "ShieldAlert"
          },
          {
            "name": "AWS Shield",
            "icon": "ShieldCheck"
          },
          {
            "name": "Palo Alto",
            "icon": "ShieldAlert"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Can you help with SOC2?",
        "a": "Yes, we prepare your entire architecture for audit."
      }
    ],
    "isPublished": true,
    "order": 8,
    "isFeatured": false
  },
  {
    "title": "SEO & Organic Growth",
    "slug": "seo",
    "category": "Marketing",
    "tagline": "Dominate Search",
    "desc": "Dominate search results with enterprise-grade technical SEO, high-authority link building, and targeted content strategies that drive compounding traffic.",
    "icon": "MonitorPlay",
    "features": [],
    "process": [],
    "results": [],
    "technologies": [
      {
        "category": "SEO Tools",
        "tools": [
          {
            "name": "Ahrefs",
            "icon": "Search"
          },
          {
            "name": "Semrush",
            "icon": "BarChart"
          },
          {
            "name": "Moz",
            "icon": "Search"
          }
        ]
      },
      {
        "category": "Analytics & Tracking",
        "tools": [
          {
            "name": "Google Analytics 4",
            "icon": "LineChart"
          },
          {
            "name": "Google Search Console",
            "icon": "LineChart"
          },
          {
            "name": "Looker Studio",
            "icon": "PieChart"
          }
        ]
      },
      {
        "category": "Technical SEO",
        "tools": [
          {
            "name": "Screaming Frog",
            "icon": "Code2"
          },
          {
            "name": "Schema Markup",
            "icon": "Code2"
          },
          {
            "name": "PageSpeed Insights",
            "icon": "Zap"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "How long does SEO take?",
        "a": "Typically 3-6 months to see significant ROI."
      }
    ],
    "isPublished": true,
    "order": 9,
    "isFeatured": false
  },
  {
    "title": "Performance Marketing",
    "slug": "performance-marketing",
    "category": "Marketing",
    "tagline": "Data-Driven ROI",
    "desc": "We deploy aggressive, data-driven paid advertising campaigns engineered to maximize your Return on Ad Spend (ROAS) across all major platforms.",
    "icon": "MonitorPlay",
    "features": [],
    "process": [],
    "results": [],
    "technologies": [
      {
        "category": "Ad Platforms",
        "tools": [
          {
            "name": "Google Ads",
            "icon": "Target"
          },
          {
            "name": "Meta Ads",
            "icon": "Users"
          },
          {
            "name": "LinkedIn Ads",
            "icon": "Briefcase"
          },
          {
            "name": "TikTok Ads",
            "icon": "MonitorPlay"
          }
        ]
      },
      {
        "category": "Tracking & Attribution",
        "tools": [
          {
            "name": "Google Tag Manager",
            "icon": "Code2"
          },
          {
            "name": "Meta Pixel",
            "icon": "Users"
          },
          {
            "name": "Triple Whale",
            "icon": "PieChart"
          }
        ]
      },
      {
        "category": "Analytics",
        "tools": [
          {
            "name": "Supermetrics",
            "icon": "Database"
          },
          {
            "name": "Google Analytics 4",
            "icon": "LineChart"
          },
          {
            "name": "HubSpot",
            "icon": "Mail"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Do you make the creatives?",
        "a": "Yes, we have a full creative studio."
      }
    ],
    "isPublished": true,
    "order": 10,
    "isFeatured": false
  },
  {
    "title": "Social Media Marketing",
    "slug": "social-media-marketing",
    "category": "Marketing",
    "tagline": "Community & Engagement",
    "desc": "Transform your social channels from broadcasting megaphones into highly engaged communities that drive brand loyalty and direct sales.",
    "icon": "MonitorPlay",
    "features": [],
    "process": [],
    "results": [],
    "technologies": [
      {
        "category": "Scheduling & Management",
        "tools": [
          {
            "name": "Sprout Social",
            "icon": "BarChart"
          },
          {
            "name": "Hootsuite",
            "icon": "Calendar"
          },
          {
            "name": "Buffer",
            "icon": "Calendar"
          },
          {
            "name": "Later",
            "icon": "Calendar"
          }
        ]
      },
      {
        "category": "Content Creation",
        "tools": [
          {
            "name": "Canva",
            "icon": "PenTool"
          },
          {
            "name": "CapCut",
            "icon": "MonitorPlay"
          },
          {
            "name": "Adobe Premiere Pro",
            "icon": "MonitorPlay"
          }
        ]
      },
      {
        "category": "Social Listening",
        "tools": [
          {
            "name": "Brandwatch",
            "icon": "Eye"
          },
          {
            "name": "Meltwater",
            "icon": "Search"
          },
          {
            "name": "Awario",
            "icon": "Target"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Do you manage TikTok?",
        "a": "Yes, short-form video is a core capability."
      }
    ],
    "isPublished": true,
    "order": 11,
    "isFeatured": false
  },
  {
    "title": "Content Marketing",
    "slug": "content-marketing",
    "category": "Marketing",
    "tagline": "Authority Building",
    "desc": "Position your brand as the undisputed thought leader in your industry through premium whitepapers, articles, and video content.",
    "icon": "MonitorPlay",
    "features": [],
    "process": [],
    "results": [],
    "technologies": [
      {
        "category": "Content Management (CMS)",
        "tools": [
          {
            "name": "WordPress",
            "icon": "Layout"
          },
          {
            "name": "Webflow",
            "icon": "Code2"
          },
          {
            "name": "Ghost",
            "icon": "PenTool"
          }
        ]
      },
      {
        "category": "SEO & Optimization",
        "tools": [
          {
            "name": "Surfer SEO",
            "icon": "Search"
          },
          {
            "name": "Clearscope",
            "icon": "Target"
          },
          {
            "name": "Grammarly",
            "icon": "PenTool"
          }
        ]
      },
      {
        "category": "Distribution",
        "tools": [
          {
            "name": "HubSpot",
            "icon": "Mail"
          },
          {
            "name": "Mailchimp",
            "icon": "Mail"
          },
          {
            "name": "LinkedIn Newsletter",
            "icon": "Briefcase"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Who writes the content?",
        "a": "Native English speakers with subject matter expertise."
      }
    ],
    "isPublished": true,
    "order": 12,
    "isFeatured": false
  },
  {
    "title": "Email Marketing",
    "slug": "email-marketing",
    "category": "Marketing",
    "tagline": "Automated Revenue",
    "desc": "Deploy intelligent, automated email workflows that nurture leads and generate sales while you sleep, boasting the highest ROI in digital marketing.",
    "icon": "MonitorPlay",
    "features": [],
    "process": [],
    "results": [],
    "technologies": [
      {
        "category": "Email Platforms (ESP)",
        "tools": [
          {
            "name": "Klaviyo",
            "icon": "Mail"
          },
          {
            "name": "ActiveCampaign",
            "icon": "Workflow"
          },
          {
            "name": "Mailchimp",
            "icon": "Mail"
          },
          {
            "name": "HubSpot",
            "icon": "Mail"
          }
        ]
      },
      {
        "category": "Testing & Deliverability",
        "tools": [
          {
            "name": "Litmus",
            "icon": "Eye"
          },
          {
            "name": "Email on Acid",
            "icon": "CheckCircle2"
          },
          {
            "name": "GlockApps",
            "icon": "ShieldCheck"
          }
        ]
      },
      {
        "category": "Data & Personalization",
        "tools": [
          {
            "name": "Segment",
            "icon": "Database"
          },
          {
            "name": "OptinMonster",
            "icon": "Users"
          },
          {
            "name": "Zapier",
            "icon": "Workflow"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Can you migrate us from Mailchimp?",
        "a": "Yes, we handle seamless ESP migrations."
      }
    ],
    "isPublished": true,
    "order": 13,
    "isFeatured": false
  },
  {
    "title": "Conversion Rate Optimization",
    "slug": "cro",
    "category": "Marketing",
    "tagline": "Maximize Traffic Value",
    "desc": "Stop paying for traffic that doesn't convert. We use rigorous A/B testing and behavioral psychology to turn more of your current visitors into paying customers.",
    "icon": "MonitorPlay",
    "features": [],
    "process": [],
    "results": [],
    "technologies": [
      {
        "category": "A/B Testing Tools",
        "tools": [
          {
            "name": "Optimizely",
            "icon": "Layout"
          },
          {
            "name": "VWO",
            "icon": "Layout"
          },
          {
            "name": "Google Optimize",
            "icon": "Target"
          }
        ]
      },
      {
        "category": "User Behavior & Heatmaps",
        "tools": [
          {
            "name": "Hotjar",
            "icon": "Eye"
          },
          {
            "name": "Crazy Egg",
            "icon": "Eye"
          },
          {
            "name": "Mouseflow",
            "icon": "MousePointerClick"
          }
        ]
      },
      {
        "category": "Analytics",
        "tools": [
          {
            "name": "Google Analytics 4",
            "icon": "BarChart"
          },
          {
            "name": "Mixpanel",
            "icon": "LineChart"
          },
          {
            "name": "Amplitude",
            "icon": "PieChart"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Do we need a lot of traffic?",
        "a": "Yes, A/B testing requires statistical significance."
      }
    ],
    "isPublished": true,
    "order": 14,
    "isFeatured": false
  },
  {
    "title": "Brand Strategy",
    "slug": "brand-strategy",
    "category": "Marketing",
    "tagline": "Market Positioning",
    "desc": "We don't just design logos; we architect powerful brand identities and market positioning that allow you to charge premium prices and command loyalty.",
    "icon": "MonitorPlay",
    "features": [],
    "process": [],
    "results": [],
    "technologies": [
      {
        "category": "Strategy & Ideation",
        "tools": [
          {
            "name": "Miro",
            "icon": "Layout"
          },
          {
            "name": "Notion",
            "icon": "BookOpen"
          },
          {
            "name": "Lucidchart",
            "icon": "Layout"
          }
        ]
      },
      {
        "category": "Design & Identity",
        "tools": [
          {
            "name": "Adobe Creative Cloud",
            "icon": "PenTool"
          },
          {
            "name": "Figma",
            "icon": "PenTool"
          },
          {
            "name": "Sketch",
            "icon": "Layout"
          }
        ]
      },
      {
        "category": "Market Research",
        "tools": [
          {
            "name": "Typeform",
            "icon": "Layout"
          },
          {
            "name": "SurveyMonkey",
            "icon": "Users"
          },
          {
            "name": "Brandwatch",
            "icon": "Search"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Do you provide brand guidelines?",
        "a": "Yes, a comprehensive digital book."
      }
    ],
    "isPublished": true,
    "order": 15,
    "isFeatured": false
  },
  {
    "title": "Influencer Marketing",
    "slug": "influencer-marketing",
    "category": "Marketing",
    "tagline": "Authentic Reach",
    "desc": "Leverage the trust of established creators to get your product in front of highly engaged, targeted audiences at scale.",
    "icon": "MonitorPlay",
    "features": [],
    "process": [],
    "results": [],
    "technologies": [
      {
        "category": "Discovery & CRM",
        "tools": [
          {
            "name": "Grin",
            "icon": "Users"
          },
          {
            "name": "Upfluence",
            "icon": "Search"
          },
          {
            "name": "Traackr",
            "icon": "Target"
          }
        ]
      },
      {
        "category": "Tracking & Affiliate",
        "tools": [
          {
            "name": "Refersion",
            "icon": "LineChart"
          },
          {
            "name": "Impact",
            "icon": "BarChart"
          },
          {
            "name": "ShareASale",
            "icon": "PieChart"
          }
        ]
      },
      {
        "category": "Content & Social Platforms",
        "tools": [
          {
            "name": "TikTok Creator Marketplace",
            "icon": "MonitorPlay"
          },
          {
            "name": "Instagram",
            "icon": "Smartphone"
          },
          {
            "name": "YouTube",
            "icon": "MonitorPlay"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "How do you measure ROI?",
        "a": "Trackable links and promo codes."
      }
    ],
    "isPublished": true,
    "order": 16,
    "isFeatured": false
  },
  {
    "title": "Marketing Analytics",
    "slug": "marketing-analytics",
    "category": "Marketing",
    "tagline": "Data Intelligence",
    "desc": "Consolidate your fragmented marketing data into unified, real-time dashboards that reveal the true ROI of every dollar you spend.",
    "icon": "MonitorPlay",
    "features": [],
    "process": [],
    "results": [],
    "technologies": [
      {
        "category": "Data Visualization",
        "tools": [
          {
            "name": "Looker Studio",
            "icon": "BarChart"
          },
          {
            "name": "Tableau",
            "icon": "PieChart"
          },
          {
            "name": "PowerBI",
            "icon": "LineChart"
          }
        ]
      },
      {
        "category": "Data Warehousing",
        "tools": [
          {
            "name": "Google BigQuery",
            "icon": "Database"
          },
          {
            "name": "Snowflake",
            "icon": "Database"
          },
          {
            "name": "Amazon Redshift",
            "icon": "Cloud"
          }
        ]
      },
      {
        "category": "Data Integration (ETL)",
        "tools": [
          {
            "name": "Supermetrics",
            "icon": "Database"
          },
          {
            "name": "Fivetran",
            "icon": "Workflow"
          },
          {
            "name": "Segment",
            "icon": "Workflow"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Do you use Looker?",
        "a": "Yes, Looker Studio and Tableau are our primary tools."
      }
    ],
    "isPublished": true,
    "order": 17,
    "isFeatured": false
  }
];
const team = [
  {
    "name": "Strategy Team",
    "department": "Management",
    "role": "4 Specialists",
    "bio": "Expert strategists aligning your business goals with digital realities.",
    "image": "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
  },
  {
    "name": "Tech Team",
    "department": "Technology",
    "role": "6 Engineers",
    "bio": "Full-stack engineers architecting scalable, high-performance systems.",
    "image": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800"
  },
  {
    "name": "Creative Team",
    "department": "Creative",
    "role": "3 Designers",
    "bio": "UI/UX designers crafting intuitive, high-conversion user experiences.",
    "image": "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800"
  },
  {
    "name": "Growth Team",
    "department": "Marketing",
    "role": "4 Marketers",
    "bio": "Performance marketers scaling your revenue and lowering acquisition costs.",
    "image": "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800"
  }
];
const testimonials = [
  {
    "name": "Rahul Mehta",
    "role": "CEO, TechNova Solutions",
    "quote": "Stratix Alliance transformed our digital presence completely. Within 6 months, our organic traffic grew 340% and leads tripled. They don't just deliver — they over-deliver.",
    "rating": 5
  },
  {
    "name": "Priya Sharma",
    "role": "Founder, GrowthLab",
    "quote": "The team understood our brand better than we did. The website they built converts at 4.2% — industry average is 1.8%. That's the Stratix difference.",
    "rating": 5
  },
  {
    "name": "Arjun Patel",
    "role": "Director, Nexus Corp",
    "quote": "We scaled from ₹20L to ₹1.2Cr in annual revenue within a year of working with Stratix. Their performance marketing is simply unmatched.",
    "rating": 5
  }
];
const blogs = [
  {
    "title": "10 SEO Strategies That Actually Work in 2025",
    "slug": "10-seo-strategies-2025",
    "excerpt": "Cut through the noise — these are the tactics driving real organic growth right now.",
    "body": "<p>Content goes here...</p>",
    "author": {
      "name": "Strategy Team"
    },
    "categoryName": "SEO",
    "isPublished": true,
    "isFeatured": true,
    "tags": [
      "SEO",
      "Growth"
    ]
  },
  {
    "title": "How to Build a High-Converting Landing Page",
    "slug": "high-converting-landing-page",
    "excerpt": "The anatomy of a landing page that converts at 4%+ — with real examples.",
    "body": "<p>Content goes here...</p>",
    "author": {
      "name": "Creative Team"
    },
    "categoryName": "Marketing",
    "isPublished": true,
    "isFeatured": false,
    "tags": [
      "CRO",
      "Marketing"
    ]
  },
  {
    "title": "AI Tools Every Digital Agency Should Be Using",
    "slug": "ai-tools-digital-agency",
    "excerpt": "From content creation to campaign optimisation — the AI stack that saves 20+ hours/week.",
    "body": "<p>Content goes here...</p>",
    "author": {
      "name": "Tech Team"
    },
    "categoryName": "AI",
    "isPublished": true,
    "isFeatured": true,
    "tags": [
      "AI",
      "Tech"
    ]
  },
  {
    "title": "The Performance Marketing Playbook for 2025",
    "slug": "performance-marketing-playbook",
    "excerpt": "How to structure your paid campaigns for maximum ROI across Google and Meta.",
    "body": "<p>Content goes here...</p>",
    "author": {
      "name": "Growth Team"
    },
    "categoryName": "Growth",
    "isPublished": true,
    "isFeatured": false,
    "tags": [
      "Ads",
      "Growth"
    ]
  },
  {
    "title": "Why Your Website Design is Killing Your Conversions",
    "slug": "website-design-killing-conversions",
    "excerpt": "Common design mistakes that cost businesses thousands in lost revenue — and how to fix them.",
    "body": "<p>Content goes here...</p>",
    "author": {
      "name": "Creative Team"
    },
    "categoryName": "Design",
    "isPublished": true,
    "isFeatured": false,
    "tags": [
      "Design",
      "CRO"
    ]
  },
  {
    "title": "Building a Digital Strategy That Actually Scales",
    "slug": "digital-strategy-that-scales",
    "excerpt": "The framework we use with every client to build a growth engine that compounds over time.",
    "body": "<p>Content goes here...</p>",
    "author": {
      "name": "Strategy Team"
    },
    "categoryName": "Strategy",
    "isPublished": true,
    "isFeatured": true,
    "tags": [
      "Strategy",
      "Business"
    ]
  }
];
const faqs = [
  {
    "question": "Do you use templates like WordPress?",
    "answer": "No. We engineer bespoke, high-performance web applications using modern stacks like React and Node.js. We do not rely on bloated CMS templates.",
    "category": "Technology",
    "isActive": true
  },
  {
    "question": "How do you handle security?",
    "answer": "We employ military-grade encryption, strict IAM policies, and regular penetration testing. Security is baked into the architecture from day one.",
    "category": "Technology",
    "isActive": true
  },
  {
    "question": "Will we own the source code?",
    "answer": "Absolutely. Upon project completion, 100% of the intellectual property and source code is transferred to your organization.",
    "category": "Technology",
    "isActive": true
  },
  {
    "question": "Should I choose Native or React Native?",
    "answer": "It depends on your requirements. React Native is excellent for most apps, reducing cost and time. Native is required for heavy graphics or deep hardware integration.",
    "category": "Technology",
    "isActive": true
  },
  {
    "question": "Do you help with App Store submission?",
    "answer": "Yes. We handle the entire compliance, review, and submission process for both Apple and Google.",
    "category": "Technology",
    "isActive": true
  },
  {
    "question": "Is my company data safe with AI?",
    "answer": "Yes. We deploy private, isolated instances of LLMs or train open-source models on your own servers. Your data is never used to train public models.",
    "category": "Technology",
    "isActive": true
  },
  {
    "question": "How quickly can we see ROI?",
    "answer": "Workflow automations typically show measurable ROI within 30 days of deployment. Complex predictive models take 3-6 months to mature.",
    "category": "Technology",
    "isActive": true
  },
  {
    "question": "Do you also build the designs?",
    "answer": "Yes, we offer full-stack development, ensuring the final product matches the design exactly.",
    "category": "Technology",
    "isActive": true
  },
  {
    "question": "Will migration disrupt our service?",
    "answer": "No, we use blue-green deployments for zero-downtime migrations.",
    "category": "Technology",
    "isActive": true
  },
  {
    "question": "Who owns the code?",
    "answer": "You do. 100%.",
    "category": "Technology",
    "isActive": true
  },
  {
    "question": "Do you do Headless Shopify?",
    "answer": "Yes, it is our specialty.",
    "category": "Technology",
    "isActive": true
  },
  {
    "question": "Can you help with SOC2?",
    "answer": "Yes, we prepare your entire architecture for audit.",
    "category": "Technology",
    "isActive": true
  },
  {
    "question": "How long does SEO take?",
    "answer": "Typically 3-6 months to see significant ROI.",
    "category": "Marketing",
    "isActive": true
  },
  {
    "question": "Do you make the creatives?",
    "answer": "Yes, we have a full creative studio.",
    "category": "Marketing",
    "isActive": true
  },
  {
    "question": "Do you manage TikTok?",
    "answer": "Yes, short-form video is a core capability.",
    "category": "Marketing",
    "isActive": true
  }
];
const careers = [
  {
    "title": "Senior React Developer",
    "slug": "senior-react-developer",
    "department": "Technology",
    "location": "Remote",
    "type": "full-time",
    "description": "Build enterprise-grade web applications.",
    "requirements": [
      "5+ years React",
      "Next.js expertise",
      "Performance optimization skills"
    ],
    "isActive": true
  },
  {
    "title": "Performance Marketing Lead",
    "slug": "performance-marketing-lead",
    "department": "Marketing",
    "location": "Mumbai",
    "type": "full-time",
    "description": "Scale paid acquisition channels for top clients.",
    "requirements": [
      "Google Ads",
      "Meta Ads",
      "Data-driven approach"
    ],
    "isActive": true
  },
  {
    "title": "UI/UX Designer",
    "slug": "ui-ux-designer",
    "department": "Creative",
    "location": "Remote",
    "type": "full-time",
    "description": "Design high-converting landing pages and apps.",
    "requirements": [
      "Figma",
      "Prototyping",
      "Conversion-focused design"
    ],
    "isActive": true
  },
  {
    "title": "SEO Strategist",
    "slug": "seo-strategist",
    "department": "Marketing",
    "location": "Remote",
    "type": "full-time",
    "description": "Drive organic growth through technical and content SEO.",
    "requirements": [
      "Technical SEO",
      "Content Strategy",
      "Analytics"
    ],
    "isActive": true
  },
  {
    "title": "AI Solutions Architect",
    "slug": "ai-solutions-architect",
    "department": "Technology",
    "location": "Remote",
    "type": "contract",
    "description": "Design and implement custom AI agents and workflows.",
    "requirements": [
      "Python",
      "LangChain",
      "OpenAI API"
    ],
    "isActive": true
  }
];
const seos = [
  {
    "page": "home",
    "title": "Stratix Alliance | Digital Growth Ecosystems",
    "description": "We design and implement integrated growth architectures for ambitious companies.",
    "keywords": [
      "growth",
      "digital marketing",
      "web development",
      "AI"
    ],
    "canonical": "https://stratixalliance.com",
    "noIndex": false
  },
  {
    "page": "about",
    "title": "About Us | Stratix Alliance",
    "description": "Strategy first. Execution always. Alliance forever. Learn about our team.",
    "keywords": [
      "about us",
      "stratix team"
    ],
    "canonical": "https://stratixalliance.com/about",
    "noIndex": false
  },
  {
    "page": "services",
    "title": "Our Services | Stratix Alliance",
    "description": "Explore our enterprise-grade technology, marketing, and AI services.",
    "keywords": [
      "services",
      "technology",
      "marketing"
    ],
    "canonical": "https://stratixalliance.com/services",
    "noIndex": false
  },
  {
    "page": "contact",
    "title": "Contact Us | Stratix Alliance",
    "description": "Get in touch for a free strategy session.",
    "keywords": [
      "contact",
      "strategy session"
    ],
    "canonical": "https://stratixalliance.com/contact",
    "noIndex": false
  },
  {
    "page": "portfolio",
    "title": "Portfolio | Stratix Alliance",
    "description": "See our recent success stories and case studies.",
    "keywords": [
      "portfolio",
      "case studies"
    ],
    "canonical": "https://stratixalliance.com/portfolio",
    "noIndex": false
  }
];

async function seed() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB.');

    console.log('Clearing existing data...');
    await Admin.deleteMany({});
    await Service.deleteMany({});
    await Team.deleteMany({});
    await Testimonial.deleteMany({});
    await Blog.deleteMany({});
    await FAQ.deleteMany({});
    await Career.deleteMany({});
    await SEO.deleteMany({});
    await Setting.deleteMany({});

    await Admin.create({
      name: 'Admin',
      email: 'mistryjenish1003@gmail.com',
      password: 'Admin@1019',
      role: 'admin'
    });
    console.log('Admin created.');

    await Service.insertMany(services);
    console.log(`Seeded ${services.length} services.`);

    await Team.insertMany(team.map((t, idx) => ({ ...t, order: idx + 1 })));
    console.log(`Seeded ${team.length} team members.`);

    await Testimonial.insertMany(testimonials.map((t, idx) => ({ ...t, order: idx + 1, isPublished: true })));
    console.log(`Seeded ${testimonials.length} testimonials.`);

    await Blog.insertMany(blogs);
    console.log(`Seeded ${blogs.length} blogs.`);

    await FAQ.insertMany(faqs);
    console.log(`Seeded ${faqs.length} FAQs.`);

    await Career.insertMany(careers);
    console.log(`Seeded ${careers.length} careers.`);

    await SEO.insertMany(seos);
    console.log(`Seeded ${seos.length} SEO records.`);

    await Setting.create([
      { key: 'site_name', value: 'Stratix Alliance', group: 'general' },
      { key: 'contact_email', value: 'hello@stratixalliance.com', group: 'general' }
    ]);
    console.log('Seeded Settings.');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seed();
