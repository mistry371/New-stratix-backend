import config from '../config/index.js';
import { AIKnowledge } from '../models/index.js';

class AIService {
  constructor() {
    // ══════════════════════════════════════════════════════════════
    // STRATIX ALLIANCE — LOCAL MULTILINGUAL SALES EXPERT ENGINE
    // Zero external API dependency. Infinite languages. Pure conversion.
    // ══════════════════════════════════════════════════════════════

    // ── Service Catalog (used for intelligent matching) ──────────
    this.services = {
      seo: {
        name: 'Enterprise SEO & AEO',
        keywords: ['seo','search','ranking','google','organic','traffic','visibility','serp','backlink','keyword','indexing','sitemap','aeo','answer engine'],
        en: `Our Enterprise SEO & AEO service has helped businesses achieve 300%+ organic traffic growth within 6 months. We handle technical SEO audits, content optimization, schema markup, and Answer Engine Optimization to dominate both Google and AI search results. Our clients typically see first-page rankings within 90 days.`,
        hi: `हमारी Enterprise SEO & AEO सर्विस ने businesses को 6 महीने में 300%+ organic traffic growth दिलाई है। हम technical SEO audit, content optimization, schema markup, और Answer Engine Optimization करते हैं — Google और AI search दोनों में dominate करने के लिए। हमारे clients को आमतौर पर 90 दिनों में first-page ranking मिल जाती है।`,
        gu: `અમારી Enterprise SEO & AEO સર્વિસે businesses ને 6 મહિનામાં 300%+ organic traffic growth અપાવી છે. અમે technical SEO audit, content optimization, schema markup, અને Answer Engine Optimization કરીએ છીએ. અમારા clients ને સામાન્ય રીતે 90 દિવસમાં first-page ranking મળી જાય છે.`
      },
      webdev: {
        name: 'Web & App Engineering',
        keywords: ['web','website','app','mobile','software','platform','saas','ecommerce','e-commerce','store','react','node','flutter','ios','android','development','develop','build','create','banao','banaao','banwana','payment','gateway','razorpay','stripe','paypal','checkout','cart','shopify'],
        en: `Our Web & App Engineering team builds enterprise-grade solutions — from high-conversion e-commerce stores to custom SaaS platforms and native mobile apps (iOS/Android). We use React, Node.js, Flutter, and cloud-native architecture. Average project delivery: 8-12 weeks with dedicated QA.`,
        hi: `हमारी Web & App Engineering team enterprise-grade solutions बनाती है — high-conversion e-commerce stores से लेकर custom SaaS platforms और native mobile apps (iOS/Android) तक। हम React, Node.js, Flutter और cloud-native architecture use करते हैं। Average delivery: 8-12 weeks, dedicated QA के साथ।`,
        gu: `અમારી Web & App Engineering ટીમ enterprise-grade solutions બનાવે છે — high-conversion e-commerce stores થી custom SaaS platforms અને native mobile apps (iOS/Android) સુધી. અમે React, Node.js, Flutter અને cloud-native architecture વાપરીએ છીએ.`
      },
      marketing: {
        name: 'Performance Marketing & Social Media',
        keywords: ['marketing','ads','ad','meta','facebook','instagram','google ads','ppc','campaign','social','media','lead','leads','sales','customer','customers','revenue','roi','conversion','funnel','generate','grow','growth','promote','promotion','business grow','digital marketing','online marketing'],
        en: `Our Performance Marketing delivers measurable ROI. We run data-driven campaigns across Google Ads, Meta (Facebook/Instagram), LinkedIn, and YouTube. Our clients average 5-8x ROAS with our proprietary targeting framework. We handle everything — creative, copywriting, A/B testing, and conversion rate optimization.`,
        hi: `हमारी Performance Marketing measurable ROI deliver करती है। हम Google Ads, Meta (Facebook/Instagram), LinkedIn और YouTube पर data-driven campaigns चलाते हैं। हमारे clients average 5-8x ROAS पाते हैं हमारे proprietary targeting framework से। Creative, copywriting, A/B testing, और conversion rate optimization — सब हम handle करते हैं।`,
        gu: `અમારી Performance Marketing measurable ROI deliver કરે છે. અમે Google Ads, Meta (Facebook/Instagram), LinkedIn અને YouTube પર data-driven campaigns ચલાવીએ છીએ. અમારા clients average 5-8x ROAS મેળવે છે.`
      },
      design: {
        name: 'UI/UX Design & Branding',
        keywords: ['design','ui','ux','brand','branding','logo','identity','figma','prototype','wireframe','creative','graphic'],
        en: `Premium brand identity is non-negotiable in today's market. Our design team creates stunning visual systems, interactive prototypes, and complete brand identities that convert. We've redesigned experiences for 100+ brands, increasing their conversion rates by an average of 40%.`,
        hi: `आज के market में premium brand identity ज़रूरी है। हमारी design team stunning visual systems, interactive prototypes, और complete brand identities बनाती है जो convert करती हैं। हमने 100+ brands के experiences redesign किए हैं, उनकी conversion rates average 40% बढ़ाई हैं।`,
        gu: `આજના market માં premium brand identity જરૂરી છે. અમારી design team stunning visual systems, interactive prototypes, અને complete brand identities બનાવે છે. અમે 100+ brands ના experiences redesign કર્યા છે.`
      },
      ai: {
        name: 'AI & Workflow Automation',
        keywords: ['artificial intelligence','automation','automate','chatbot','workflow','crm automation','machine learning','ml model','rag system'],
        en: `AI and Workflow Automation can cut your operational costs by up to 60%. We build custom AI chatbots, RAG-powered knowledge systems, CRM automations, and intelligent document processing pipelines. Our solutions integrate seamlessly with your existing tech stack.`,
        hi: `AI और Workflow Automation आपकी operational costs को 60% तक कम कर सकता है। हम custom AI chatbots, RAG-powered knowledge systems, CRM automations, और intelligent document processing pipelines बनाते हैं। हमारे solutions आपके existing tech stack के साथ seamlessly integrate होते हैं।`,
        gu: `AI અને Workflow Automation તમારા operational costs ને 60% સુધી ઘટાડી શકે છે. અમે custom AI chatbots, RAG-powered knowledge systems, CRM automations, અને intelligent document processing pipelines બનાવીએ છીએ.`
      },
      consulting: {
        name: 'Business & Digital Consulting',
        keywords: ['consulting','consultant','digital transformation','business strategy','advise','advisor','business roadmap'],
        en: `Our Business Consulting service provides a complete digital transformation roadmap. We analyze your current operations, identify growth levers, and architect a strategy to scale your revenue 3-5x. Our consultants have scaled 200+ businesses across 15+ industries.`,
        hi: `हमारी Business Consulting service complete digital transformation roadmap provide करती है। हम आपके current operations analyze करते हैं, growth levers identify करते हैं, और revenue 3-5x scale करने की strategy बनाते हैं। हमारे consultants ने 15+ industries में 200+ businesses scale किए हैं।`,
        gu: `અમારી Business Consulting service complete digital transformation roadmap provide કરે છે. અમે તમારા current operations analyze કરીએ છીએ, growth levers identify કરીએ છીએ, અને revenue 3-5x scale કરવાની strategy બનાવીએ છીએ.`
      }
    };

    // ── Specific FAQ System (fires BEFORE generic service match) ──
    this.faqs = [
      {
        patterns: ['payment','gateway','razorpay','stripe','paypal','pay online','payment integration','integrate payment'],
        en: 'Yes! We integrate all major payment gateways — Razorpay, Stripe, PayPal, Paytm, and UPI. Whether it\'s a one-time payment, subscription billing, or marketplace split payments, we handle the complete integration with your platform.',
        hi: 'हाँ! हम सभी major payment gateways integrate करते हैं — Razorpay, Stripe, PayPal, Paytm, और UPI। One-time payment हो, subscription billing हो, या marketplace split payments — सब handle करते हैं।',
        gu: 'હા! અમે બધા major payment gateways integrate કરીએ છીએ — Razorpay, Stripe, PayPal, Paytm, અને UPI. One-time payment હોય, subscription billing હોય — બધું handle કરીએ છીએ.'
      },
      {
        patterns: ['technology','technologies','tech stack','what do you use','which language','programming','framework','tools'],
        en: 'We use a modern, production-grade tech stack:\n• Frontend: React, Next.js, Vue.js, Flutter\n• Backend: Node.js, Python, Java\n• Database: MongoDB, PostgreSQL, Redis\n• Cloud: AWS, GCP, Azure\n• DevOps: Docker, Kubernetes, CI/CD pipelines\n\nWe pick the best stack based on your project needs.',
        hi: 'हम modern, production-grade tech stack use करते हैं:\n• Frontend: React, Next.js, Vue.js, Flutter\n• Backend: Node.js, Python, Java\n• Database: MongoDB, PostgreSQL, Redis\n• Cloud: AWS, GCP, Azure\n• DevOps: Docker, Kubernetes, CI/CD\n\nहम आपके project needs के हिसाब से best stack choose करते हैं।',
        gu: 'અમે modern, production-grade tech stack વાપરીએ છીએ:\n• Frontend: React, Next.js, Vue.js, Flutter\n• Backend: Node.js, Python, Java\n• Database: MongoDB, PostgreSQL, Redis\n• Cloud: AWS, GCP, Azure'
      },
      {
        patterns: ['inventory','stock','manage inventory','inventory management','warehouse'],
        en: 'Absolutely! We build complete inventory management systems with real-time stock tracking, automated reorder alerts, multi-warehouse support, and barcode/QR integration. It all syncs with your e-commerce storefront.',
        hi: 'बिल्कुल! हम complete inventory management systems बनाते हैं — real-time stock tracking, automated reorder alerts, multi-warehouse support, और barcode/QR integration के साथ।',
        gu: 'બિલકુલ! અમે complete inventory management systems બનાવીએ છીએ — real-time stock tracking, automated reorder alerts, multi-warehouse support સાથે.'
      },
      {
        patterns: ['roi','return on investment','what roi','roas','what results','results expect','guarantee'],
        en: 'Our clients typically see:\n• SEO: 200-400% organic traffic growth in 6 months\n• Paid Ads: 5-8x ROAS on average\n• E-commerce: 30-60% increase in conversions\n\nResults vary by industry, but we back everything with data and transparent reporting.',
        hi: 'हमारे clients typically देखते हैं:\n• SEO: 6 months में 200-400% organic traffic growth\n• Paid Ads: average 5-8x ROAS\n• E-commerce: conversions में 30-60% increase\n\nResults industry के हिसाब से vary करते हैं, लेकिन हम transparent reporting देते हैं।',
        gu: 'અમારા clients typically જુએ છે:\n• SEO: 6 months માં 200-400% organic traffic growth\n• Paid Ads: average 5-8x ROAS\n• E-commerce: conversions માં 30-60% increase'
      },
      {
        patterns: ['portfolio','previous work','past project','examples','case study','case studies','show me','dikhao','sample'],
        en: 'We\'ve delivered 200+ projects across e-commerce, SaaS, fintech, healthcare, and more. You can check our portfolio and case studies right on this website! Would you like me to point you to a specific industry?',
        hi: 'हमने 200+ projects deliver किए हैं e-commerce, SaaS, fintech, healthcare, और कई industries में। आप हमारे portfolio और case studies इसी website पर देख सकते हैं! क्या आप किसी specific industry के examples देखना चाहेंगे?',
        gu: 'અમે 200+ projects deliver કર્યા છે e-commerce, SaaS, fintech, healthcare, અને ઘણી industries માં. તમે અમારા portfolio અને case studies આ website પર જ જોઈ શકો છો!'
      },
      {
        patterns: ['maintenance','support','after launch','post launch','warranty','bug fix','ongoing'],
        en: 'We provide comprehensive post-launch support including bug fixes, performance monitoring, security updates, and feature enhancements. We offer flexible maintenance plans — monthly or on-demand, tailored to your needs.',
        hi: 'हम comprehensive post-launch support provide करते हैं — bug fixes, performance monitoring, security updates, और feature enhancements। Monthly या on-demand — आपकी जरूरत के हिसाब से flexible plans।',
        gu: 'અમે comprehensive post-launch support provide કરીએ છીએ — bug fixes, performance monitoring, security updates, અને feature enhancements. Monthly અથવા on-demand flexible plans.'
      },
      {
        patterns: ['team','how many people','team size','who works','developers','employees'],
        en: 'Our team includes 50+ specialists — full-stack developers, UI/UX designers, SEO experts, performance marketers, project managers, and QA engineers. Every project gets a dedicated team with a single point of contact.',
        hi: 'हमारी team में 50+ specialists हैं — full-stack developers, UI/UX designers, SEO experts, performance marketers, project managers, और QA engineers। हर project को dedicated team मिलती है।',
        gu: 'અમારી team માં 50+ specialists છે — full-stack developers, UI/UX designers, SEO experts, performance marketers, project managers, અને QA engineers.'
      },
      {
        patterns: ['location','where are you','office','address','based','kahan','city'],
        en: 'We\'re based in India with clients across the globe. We work remotely with clients in the US, UK, UAE, Australia, and more. For local meetings, feel free to reach out and we\'ll set something up!',
        hi: 'हम India based हैं और globally clients के साथ काम करते हैं — US, UK, UAE, Australia और कई देशों में। Local meeting के लिए +91-63519-46762 पर contact करें!',
        gu: 'અમે India based છીએ અને globally clients સાથે કામ કરીએ છીએ — US, UK, UAE, Australia અને ઘણા દેશોમાં.'
      },
      {
        patterns: ['free','trial','demo','test','try before'],
        en: 'We offer a FREE 30-minute strategy consultation where our experts analyze your business and recommend the best approach. For software projects, we can provide wireframes and prototypes before development begins. Interested?',
        hi: 'हम FREE 30-minute strategy consultation offer करते हैं जहाँ हमारे experts आपके business को analyze करके best approach recommend करते हैं। Software projects के लिए development शुरू होने से पहले wireframes और prototypes मिलते हैं।',
        gu: 'અમે FREE 30-minute strategy consultation offer કરીએ છીએ. Software projects માટે development શરૂ થતાં પહેલાં wireframes અને prototypes મળે છે.'
      },
      {
        patterns: ['refund','cancel','money back','not satisfied','unhappy'],
        en: 'We work on milestone-based payments with clear deliverables at each stage. If at any milestone you\'re not satisfied, we revise until you are. Your investment is always protected with transparent agreements.',
        hi: 'हम milestone-based payments पर काम करते हैं। हर stage पर clear deliverables होते हैं। अगर किसी milestone पर satisfied नहीं हैं, तो हम revise करते हैं। Transparent agreements से आपकी investment protected रहती है।',
        gu: 'અમે milestone-based payments પર કામ કરીએ છીએ. દરેક stage પર clear deliverables હોય છે. Transparent agreements થી તમારી investment protected રહે છે.'
      }
    ];

    // ── Multilingual Response Templates ──────────────────────────
    this.responses = {
      greeting: {
        en: [
          "Welcome to Stratix Alliance! I'm your dedicated Business Consultant. We've helped 200+ businesses scale their revenue through technology and marketing. What's the #1 challenge in your business right now?",
          "Hi there! I'm the Stratix Alliance Strategy Expert. We specialize in turning businesses into market leaders through SEO, custom software, and performance marketing. Tell me — what does your business do and where do you want to take it?"
        ],
        hi: [
          "Stratix Alliance में आपका स्वागत है! मैं आपका dedicated Business Consultant हूँ। हमने 200+ businesses को technology और marketing के ज़रिए scale किया है। आपके business में अभी सबसे बड़ी challenge क्या है?",
          "नमस्ते! मैं Stratix Alliance का Strategy Expert हूँ। हम SEO, custom software, और performance marketing से businesses को market leaders बनाते हैं। बताइए — आपका business क्या करता है और आप उसे कहाँ ले जाना चाहते हैं?"
        ],
        gu: [
          "Stratix Alliance માં તમારું સ્વાગત છે! હું તમારો dedicated Business Consultant છું. અમે 200+ businesses ને technology અને marketing થી scale કર્યા છે. તમારા business માં અત્યારે સૌથી મોટો challenge શું છે?",
          "નમસ્તે! હું Stratix Alliance નો Strategy Expert છું. અમે SEO, custom software, અને performance marketing થી businesses ને market leaders બનાવીએ છીએ. જણાવો — તમારો business શું કરે છે?"
        ]
      },
      pricing: {
        en: "Every project we build is custom-tailored for maximum ROI — that's why our clients love us. The investment depends on scope, integrations, and timeline. But here's the good news: we offer a **FREE 30-minute Strategy Call** where our solutions architect will break down exactly what you need and provide a transparent estimate. Shall I schedule that for you? Just share your phone number or email.",
        hi: "हमारा हर project custom-tailored होता है maximum ROI के लिए — इसीलिए हमारे clients हमें पसंद करते हैं। Investment scope, integrations, और timeline पर depend करता है। लेकिन अच्छी बात यह है: हम **FREE 30-minute Strategy Call** offer करते हैं जहाँ हमारे solutions architect बताएंगे exactly क्या चाहिए और transparent estimate देंगे। क्या मैं schedule करूँ? बस अपना phone number या email share कीजिए।",
        gu: "અમારો દરેક project custom-tailored હોય છે maximum ROI માટે. Investment scope, integrations, અને timeline પર depend કરે છે. પરંતુ સારી વાત એ છે: અમે **FREE 30-minute Strategy Call** offer કરીએ છીએ. શું હું schedule કરું? બસ તમારો phone number અથવા email share કરો."
      },
      contact: {
        en: "Absolutely! Our expert team is ready to help. You can:\n• 📞 Call us directly: **+91-63519-46762**\n• 💬 Click the WhatsApp button on your screen for instant chat\n• 📧 Or simply share your email/phone here and we'll reach out within 30 minutes!\n\nWhat works best for you?",
        hi: "बिल्कुल! हमारी expert team ready है। आप:\n• 📞 हमें directly call करें: **+91-63519-46762**\n• 💬 Screen पर WhatsApp button click करें instant chat के लिए\n• 📧 या बस अपना email/phone यहाँ share करें, हम 30 minutes में contact करेंगे!\n\nआपके लिए क्या best रहेगा?",
        gu: "બિલકુલ! અમારી expert team ready છે. તમે:\n• 📞 અમને directly call કરો: **+91-63519-46762**\n• 💬 Screen પર WhatsApp button click કરો\n• 📧 અથવા બસ તમારો email/phone અહીં share કરો, અમે 30 minutes માં contact કરીશું!\n\nતમારા માટે શું best રહેશે?"
      },
      agreement: {
        en: "Excellent choice! To prepare a detailed, customized proposal for your project, I just need a few details:\n\n1️⃣ Your Name\n2️⃣ Phone Number or Email\n3️⃣ Brief description of what you need\n\nOur solutions architect will personally reach out within 30 minutes with a tailored recommendation. You can also call us directly at **+91-63519-46762**.",
        hi: "बढ़िया! आपके project के लिए detailed, customized proposal तैयार करने के लिए बस कुछ details चाहिए:\n\n1️⃣ आपका नाम\n2️⃣ Phone Number या Email\n3️⃣ क्या चाहिए उसका brief description\n\nहमारे solutions architect 30 minutes में personally contact करेंगे tailored recommendation के साथ। आप directly भी call कर सकते हैं: **+91-63519-46762**",
        gu: "ઉત્તમ! તમારા project માટે detailed, customized proposal તૈયાર કરવા માટે બસ થોડી details જોઈએ:\n\n1️⃣ તમારું નામ\n2️⃣ Phone Number અથવા Email\n3️⃣ શું જોઈએ છે તેનું brief description\n\nઅમારા solutions architect 30 minutes માં personally contact કરશે. તમે directly પણ call કરી શકો: **+91-63519-46762**"
      },
      timeline: {
        en: "Great question! Timelines depend on project complexity:\n• 🌐 Website / Landing Page: **2-4 weeks**\n• 📱 Mobile App: **8-12 weeks**\n• 🛒 E-Commerce Platform: **6-10 weeks**\n• 📈 SEO Results: **First rankings in 60-90 days**\n• 🎯 Ad Campaigns: **Live within 48 hours, results in 7 days**\n\nWe also offer **fast-track delivery** for urgent projects. Want me to connect you with our project manager for an exact timeline?",
        hi: "बढ़िया सवाल! Timeline project complexity पर depend करता है:\n• 🌐 Website / Landing Page: **2-4 weeks**\n• 📱 Mobile App: **8-12 weeks**\n• 🛒 E-Commerce Platform: **6-10 weeks**\n• 📈 SEO Results: **60-90 days में first rankings**\n• 🎯 Ad Campaigns: **48 hours में live, 7 days में results**\n\nUrgent projects के लिए **fast-track delivery** भी available है। क्या मैं आपको हमारे project manager से connect करूँ exact timeline के लिए?",
        gu: "સરસ સવાલ! Timeline project complexity પર depend કરે છે:\n• 🌐 Website / Landing Page: **2-4 weeks**\n• 📱 Mobile App: **8-12 weeks**\n• 🛒 E-Commerce Platform: **6-10 weeks**\n• 📈 SEO Results: **60-90 days માં first rankings**\n• 🎯 Ad Campaigns: **48 hours માં live, 7 days માં results**\n\nUrgent projects માટે **fast-track delivery** પણ available છે. શું હું તમને project manager સાથે connect કરું?"
      },
      fallback: {
        en: "That's a great point! At Stratix Alliance, we offer end-to-end digital solutions — from SEO and performance marketing to custom software development and AI automation. We've scaled 200+ businesses across multiple industries.\n\nTo give you the most relevant recommendation, could you tell me:\n1. What does your business do?\n2. What's the biggest growth challenge you're facing right now?\n\nOr if you'd prefer, I can schedule a **FREE Strategy Call** with our experts — just share your phone number!",
        hi: "बढ़िया बात! Stratix Alliance में हम end-to-end digital solutions offer करते हैं — SEO और performance marketing से लेकर custom software development और AI automation तक। हमने multiple industries में 200+ businesses scale किए हैं।\n\nआपको सबसे relevant recommendation देने के लिए, बताइए:\n1. आपका business क्या करता है?\n2. अभी सबसे बड़ी growth challenge क्या है?\n\nया अगर चाहें तो मैं हमारे experts के साथ **FREE Strategy Call** schedule कर सकता हूँ — बस अपना phone number share कीजिए!",
        gu: "સરસ વાત! Stratix Alliance માં અમે end-to-end digital solutions offer કરીએ છીએ — SEO અને performance marketing થી custom software development અને AI automation સુધી. અમે multiple industries માં 200+ businesses scale કર્યા છે.\n\nતમને સૌથી relevant recommendation આપવા માટે, જણાવો:\n1. તમારો business શું કરે છે?\n2. અત્યારે સૌથી મોટો growth challenge શું છે?\n\nઅથવા હું અમારા experts સાથે **FREE Strategy Call** schedule કરી શકું — બસ તમારો phone number share કરો!"
      }
    };
  }

  // ══════════════════════════════════════════════════════════════
  // LANGUAGE DETECTION ENGINE
  // ══════════════════════════════════════════════════════════════
  _detectLanguage(text) {
    const devanagariCount = (text.match(/[\u0900-\u097F]/g) || []).length;
    const gujaratiCount = (text.match(/[\u0A80-\u0AFF]/g) || []).length;
    const latinCount = (text.match(/[a-zA-Z]/g) || []).length;
    const totalChars = text.replace(/\s/g, '').length || 1;

    if (gujaratiCount / totalChars > 0.15) return 'gu';
    if (devanagariCount / totalChars > 0.15) return 'hi';

    // Hinglish detection (Latin script but Hindi words)
    const hindiWords = ['mujhe','chahiye','karna','karo','hai','hain','kya','mera','mere','humara','hamare','aap','aapka','aapke','aapki','business','kaise','kaisa','karein','karenge','batao','bataiye','batayen','kitna','kitne','kitni','paisa','paise','rupees','rupay','lakh','crore','accha','theek','haan','nahi','nahin','zaroorat','jaroorat','website','banao','banaao','banwana','dikhao','samjhao','baat','kar','raha','rahi','rahe','ho','hoon','hum','tum','uska','uski','unka','unki','yeh','woh','kaun','kahan','kidhar','kab','sabse','bahut','bohot','bohut','zyada','jyada','kam','achha','sahi','galat','pehle','baad','abhi','jaldi','dheere','chalo','dekho','suno','bolo','mujhko','humko','unko','isko','usko','wala','wali','wale','se','ke','ka','ki','ko','me','pe','par','tak','bhi','aur','ya','lekin','magar','isliye','kyunki','agar','toh','phir','fir'];
    const words = text.toLowerCase().split(/\s+/);
    const hindiWordCount = words.filter(w => hindiWords.includes(w.replace(/[^a-z]/g, ''))).length;

    if (hindiWordCount >= 2 || (hindiWordCount >= 1 && words.length <= 5)) return 'hi';

    return 'en';
  }

  // ══════════════════════════════════════════════════════════════
  // INTENT DETECTION ENGINE
  // ══════════════════════════════════════════════════════════════
  _detectIntent(text) {
    const lower = text.toLowerCase().replace(/[^\w\s]/g, '');

    // Greeting
    if (/^(hi|hello|hey|namaste|namaskar|kem|helo|sup|yo|good morning|good evening|howdy|shubh)\b/.test(lower) || 
        /^(नमस्ते|नमस्कार|हेलो|हाय|હેલો|નમસ્તે)/.test(text)) {
      return 'greeting';
    }

    // Agreement / Ready to buy
    if (/\b(yes|sure|ok|okay|haan|ha|haji|theek|thik|sahi|definitely|absolutely|zaroor|bilkul|done|let.?s do|ready|interested|want to start|shuru|chalu)\b/.test(lower)) {
      return 'agreement';
    }

    // Pricing
    if (/\b(price|cost|budget|kitna|paisa|paise|rupees|rupay|lakh|crore|charge|fee|fees|invest|investment|how much|rate|rates|quote|quotation|estimate|affordable|cheap|expensive|kharcha|kimat)\b/.test(lower)) {
      return 'pricing';
    }

    // Timeline
    if (/\b(timeline|how long|when|kitna time|kab|duration|deadline|delivery|urgent|asap|weeks|months)\b/.test(lower)) {
      return 'timeline';
    }

    // Contact / Human
    if (/\b(contact|call me|talk to|speak|human|agent|person|whatsapp|reach out|connect me|insaan|vyakti)\b/.test(lower)) {
      return 'contact';
    }

    // ── FAQ matching (specific questions FIRST) ──────────────
    for (let i = 0; i < this.faqs.length; i++) {
      const faq = this.faqs[i];
      if (faq.patterns.some(p => lower.includes(p))) {
        return `faq:${i}`;
      }
    }

    // ── Service matching (generic, only if no FAQ matched) ───
    // Score each service by number of keyword matches
    let bestService = null;
    let bestScore = 0;
    for (const [key, service] of Object.entries(this.services)) {
      const score = service.keywords.filter(kw => lower.includes(kw)).length;
      if (score > bestScore) {
        bestScore = score;
        bestService = key;
      }
    }
    if (bestService && bestScore > 0) {
      return `service:${bestService}`;
    }

    return 'fallback';
  }

  // ══════════════════════════════════════════════════════════════
  // KNOWLEDGE BASE SEARCH
  // ══════════════════════════════════════════════════════════════
  async searchKnowledge(query, limit = 5) {
    try {
      const docs = await AIKnowledge.find(
        { $text: { $search: query }, isActive: true },
        { score: { $meta: 'textScore' } }
      )
        .sort({ score: { $meta: 'textScore' } })
        .limit(limit)
        .lean();
      return docs;
    } catch {
      return [];
    }
  }

  _buildContext(docs) {
    if (!docs.length) return '';
    return '\n\nRelevant company knowledge:\n' + docs.map((d) => `Q: ${d.question}\nA: ${d.answer}`).join('\n\n');
  }

  // ══════════════════════════════════════════════════════════════
  // MAIN CHAT ENGINE — MULTILINGUAL SALES EXPERT
  // ══════════════════════════════════════════════════════════════
  async chat(messages, userMessage, pageContext = '') {
    const lang = this._detectLanguage(userMessage);
    const intent = this._detectIntent(userMessage);
    const msgCount = messages.length;

    // Search knowledge base for additional context
    let knowledgeAnswer = '';
    try {
      const docs = await this.searchKnowledge(userMessage, 2);
      if (docs.length > 0) {
        knowledgeAnswer = docs[0].answer;
      }
    } catch {}

    let response = '';

    // ── Handle Intents ─────────────────────────────────────────
    if (intent.startsWith('faq:')) {
      const faqIdx = parseInt(intent.split(':')[1]);
      const faq = this.faqs[faqIdx];
      response = faq[lang] || faq.en;
      
      const cta = lang === 'hi'
        ? `\n\nइसके बारे में और जानना चाहते हैं? अपना number share कीजिए!`
        : lang === 'gu'
        ? `\n\nઆ વિશે વધુ જાણવા માંગો છો? તમારો number share કરો!`
        : `\n\nWant to know more? Share your number and our expert will call you!`;
      response += cta;
    }
    else if (intent === 'greeting') {
      const greetings = this.responses.greeting[lang] || this.responses.greeting.en;
      response = greetings[Math.floor(Math.random() * greetings.length)];

      // Page-context aware greeting
      if (pageContext) {
        const pc = pageContext.toLowerCase();
        const contextService = Object.entries(this.services).find(([_, s]) => 
          s.keywords.some(kw => pc.includes(kw))
        );
        if (contextService) {
          const [key, svc] = contextService;
          const addon = lang === 'hi' 
            ? `\n\nमैं देख रहा हूँ कि आप हमारी **${svc.name}** service explore कर रहे हैं। क्या आप इसके बारे में details जानना चाहेंगे?`
            : lang === 'gu'
            ? `\n\nહું જોઈ રહ્યો છું કે તમે અમારી **${svc.name}** service explore કરી રહ્યા છો. શું તમે આ વિશે details જાણવા માંગો છો?`
            : `\n\nI see you're exploring our **${svc.name}** service. Would you like me to walk you through how it can help your business specifically?`;
          response += addon;
        }
      }
    }
    else if (intent === 'agreement') {
      response = this.responses.agreement[lang] || this.responses.agreement.en;
    }
    else if (intent === 'pricing') {
      response = this.responses.pricing[lang] || this.responses.pricing.en;
    }
    else if (intent === 'timeline') {
      response = this.responses.timeline[lang] || this.responses.timeline.en;
    }
    else if (intent === 'contact') {
      response = this.responses.contact[lang] || this.responses.contact.en;
    }
    else if (intent.startsWith('service:')) {
      const serviceKey = intent.split(':')[1];
      const svc = this.services[serviceKey];
      const desc = svc[lang] || svc.en;
      
      const cta = lang === 'hi'
        ? `\n\nक्या आप इसके बारे में और जानना चाहेंगे? अपना phone number share कीजिए, हमारे expert 30 min में call करेंगे!`
        : lang === 'gu'
        ? `\n\nશું તમે આ વિશે વધુ જાણવા માંગો છો? તમારો phone number share કરો, અમારા expert 30 min માં call કરશે!`
        : `\n\nWant to explore this for your business? Share your phone number and our expert will call you within 30 minutes!`;
      
      response = desc + cta;
    }
    else {
      // Fallback — but still push for conversion
      response = this.responses.fallback[lang] || this.responses.fallback.en;

      // If knowledge base has a relevant answer, use it instead
      if (knowledgeAnswer) {
        const cta = lang === 'hi'
          ? `\n\nइस topic पर detailed discussion के लिए अपना phone number share कीजिए!`
          : lang === 'gu'
          ? `\n\nઆ topic પર detailed discussion માટે તમારો phone number share કરો!`
          : `\n\nWant to discuss this further? Share your phone number and we'll call you!`;
        response = knowledgeAnswer + cta;
      }
    }

    // ── Multi-turn Sales Escalation ────────────────────────────
    // After 6+ messages, gently push for contact details
    if (msgCount >= 6 && intent !== 'agreement' && intent !== 'contact') {
      const escalation = lang === 'hi'
        ? `\n\n⚡ अभी contact share करें तो FREE audit + proposal मिलेगा!`
        : lang === 'gu'
        ? `\n\n⚡ અત્યારે contact share કરો તો FREE audit + proposal મળશે!`
        : `\n\n⚡ Share your contact now for a FREE audit + proposal!`;
      response += escalation;
    }

    return response;
  }

  // ══════════════════════════════════════════════════════════════
  // LEAD SCORING — LOCAL INTELLIGENCE
  // ══════════════════════════════════════════════════════════════
  async scoreLead(conversation) {
    const text = conversation.toLowerCase();
    let score = 25;

    // High-intent signals
    if (/budget|cost|price|invest|paisa|paise|kitna|kimat|lakh|crore/.test(text)) score += 20;
    if (/urgent|asap|fast|jaldi|immediately|turant|abhi/.test(text)) score += 20;
    if (/proposal|estimate|quote|quotation/.test(text)) score += 25;
    if (/yes|sure|ok|ready|interested|haan|bilkul|zaroor/.test(text)) score += 15;
    
    // Service-specific interest
    if (/app|ecommerce|saas|software|platform/.test(text)) score += 10;
    if (/seo|marketing|ads|campaign/.test(text)) score += 10;
    
    // Engagement depth
    if (text.length > 300) score += 10;
    if (text.length > 600) score += 5;
    
    // Contact info shared (highest intent)
    if (/@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(text)) score += 15; // Email
    if (/(\+?\d{10,13}|\d{3}[-.\s]?\d{3}[-.\s]?\d{4})/.test(text)) score += 15; // Phone

    return Math.min(100, score);
  }

  // ══════════════════════════════════════════════════════════════
  // CHAT SUMMARIZATION — LOCAL INTELLIGENCE
  // ══════════════════════════════════════════════════════════════
  async summarizeChat(messages) {
    if (!messages || messages.length === 0) return 'No summary available.';
    
    const userMessages = messages.filter(m => m.role === 'user').map(m => m.content.toLowerCase());
    const fullText = userMessages.join(' ');

    // Detect primary interest
    let interests = [];
    for (const [key, svc] of Object.entries(this.services)) {
      if (svc.keywords.some(kw => fullText.includes(kw))) {
        interests.push(svc.name);
      }
    }

    // Detect language used
    const lang = this._detectLanguage(userMessages.join(' '));
    const langName = lang === 'hi' ? 'Hindi/Hinglish' : lang === 'gu' ? 'Gujarati' : 'English';

    // Detect intent signals
    let signals = [];
    if (/budget|cost|price|kitna/.test(fullText)) signals.push('discussed pricing');
    if (/urgent|asap|jaldi/.test(fullText)) signals.push('expressed urgency');
    if (/proposal|estimate|quote/.test(fullText)) signals.push('requested proposal');
    if (/@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(fullText)) signals.push('shared email');
    if (/(\+?\d{10,13})/.test(fullText)) signals.push('shared phone number');

    const interestStr = interests.length > 0 ? interests.join(', ') : 'General Inquiry';
    const signalStr = signals.length > 0 ? ` Key signals: ${signals.join(', ')}.` : '';
    
    return `User inquired about ${interestStr} (communicated in ${langName}, ${messages.length} messages exchanged).${signalStr}`;
  }

  /**
   * Parse raw text data (like a web scrape or CSV) into structured lead objects using AI.
   * @param {string} rawData - Unstructured text data containing potential leads.
   * @returns {Array} Array of parsed lead objects.
   */
  async parseBulkLeads(rawData) {
    try {
      const leads = [];
      const lines = rawData.split(/\r?\n/).filter(l => l.trim().length > 0);
      if (lines.length === 0) return [];
      
      let separator = '\t';
      const firstLine = lines[0];
      if (!firstLine.includes('\t') && firstLine.includes(',')) separator = ',';
      
      let rows = lines.map(line => {
        if (separator === ',') {
          const row = [];
          let cur = '';
          let inQuote = false;
          for (let i = 0; i < line.length; i++) {
              let c = line[i];
              if (inQuote) {
                  if (c === '"') {
                      if (i + 1 < line.length && line[i+1] === '"') { cur += '"'; i++; }
                      else { inQuote = false; }
                  } else { cur += c; }
              } else {
                  if (c === '"') { inQuote = true; }
                  else if (c === ',') { row.push(cur.trim()); cur = ''; }
                  else { cur += c; }
              }
          }
          row.push(cur.trim());
          return row;
        }
        return line.split(separator).map(s => s.trim());
      });
      
      const headers = rows[0].map(h => h.toLowerCase().replace(/[^a-z0-9]/g, ''));
      let colMap = { name: -1, email: -1, phone: -1, company: -1, industry: -1, notes: -1 };
      const aliases = {
        name: ['name', 'first', 'last', 'contact', 'person'],
        email: ['email', 'mail'],
        phone: ['phone', 'mobile', 'cell', 'whatsapp', 'telephone'],
        company: ['company', 'business', 'org'],
        industry: ['industry', 'sector', 'category'],
        notes: ['notes', 'description', 'message', 'requirement']
      };
      
      let hasHeaders = false;
      for (let i = 0; i < headers.length; i++) {
         const h = headers[i];
         for (const [key, matchers] of Object.entries(aliases)) {
            if (colMap[key] === -1 && matchers.some(m => h.includes(m))) {
               colMap[key] = i;
               hasHeaders = true;
               break;
            }
         }
      }
      
      if (!hasHeaders) {
         const firstData = rows[0];
         for (let i = 0; i < firstData.length; i++) {
            const val = firstData[i];
            if (colMap.email === -1 && /@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(val)) colMap.email = i;
            else if (colMap.phone === -1 && /[\d\+\-\(\)\s]{8,15}/.test(val) && /\d/.test(val)) colMap.phone = i;
            else if (colMap.name === -1 && val.length > 2 && val.length < 30 && !/\d/.test(val)) colMap.name = i;
            else if (colMap.company === -1 && val.length > 2) colMap.company = i;
         }
      } else {
         rows.shift();
      }
      
      for (const row of rows) {
        if (row.length === 0 || (row.length === 1 && !row[0])) continue;
        
        let name = colMap.name !== -1 && row[colMap.name] ? row[colMap.name] : '';
        let email = colMap.email !== -1 && row[colMap.email] ? row[colMap.email] : '';
        let phone = colMap.phone !== -1 && row[colMap.phone] ? row[colMap.phone] : '';
        let company = colMap.company !== -1 && row[colMap.company] ? row[colMap.company] : '';
        let industry = colMap.industry !== -1 && row[colMap.industry] ? row[colMap.industry] : 'General';
        let notes = colMap.notes !== -1 && row[colMap.notes] ? row[colMap.notes] : '';
        
        if (!name && email) {
           name = email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
        }
        
        if (name || email || phone || company) {
           leads.push({
             name: name || 'Unknown',
             email: email ? email.toLowerCase() : 'no-email@extracted.com',
             phone: phone || '',
             company: company || '',
             industry: industry || 'General',
             budget: '',
             requirements: notes ? notes.substring(0, 150) : '',
             notes: 'Parsed accurately from tabular data'
           });
        }
      }
      
      if (leads.length === 0) {
         leads.push({ name: 'Unknown Data', email: '', phone: '', company: '', industry: 'General', requirements: rawData.substring(0, 200), notes: 'Failed to extract columns.' });
      }
      
      return leads;
    } catch (error) {
      console.error('Spreadsheet parseBulkLeads error:', error);
      throw error;
    }
  }
}

export default new AIService();
