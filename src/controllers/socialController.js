import axios from 'axios';
import Setting from '../models/Setting.js';

// --- DUMMY DATA FALLBACKS ---
const DUMMY_INSTAGRAM_FEED = [
  { id: 'ig1', type: 'IMAGE', media_url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=2070', permalink: '#', caption: 'Scaling our enterprise architecture for global reach 🚀 #TechLeadership' },
  { id: 'ig2', type: 'IMAGE', media_url: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=2070', permalink: '#', caption: 'Behind the scenes at the Stratix Summit 2026. What an incredible turnout!' },
  { id: 'ig3', type: 'IMAGE', media_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2015', permalink: '#', caption: 'Data-driven decisions = Exponential Growth. 📈' },
  { id: 'ig4', type: 'IMAGE', media_url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2070', permalink: '#', caption: 'Collaboration is the foundation of innovation. Meet our elite engineering team.' },
  { id: 'ig5', type: 'IMAGE', media_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070', permalink: '#', caption: 'Deploying our latest AI integration. The future is automated.' },
  { id: 'ig6', type: 'IMAGE', media_url: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1932', permalink: '#', caption: 'Strategy meeting for the upcoming Q3 aggressive expansion phase.' }
];

const DUMMY_GOOGLE_REVIEWS = [
  { id: 'gr1', author_name: 'Sarah Jenkins', profile_photo_url: 'https://i.pravatar.cc/150?img=1', rating: 5, text: 'Stratix completely transformed our digital presence. Within 3 months, our inbound leads doubled. Their technical expertise is unmatched.', relative_time_description: '2 weeks ago' },
  { id: 'gr2', author_name: 'David Chen', profile_photo_url: 'https://i.pravatar.cc/150?img=11', rating: 5, text: 'The most elite agency we have ever partnered with. They engineered a custom SaaS architecture that scaled flawlessly during our product launch.', relative_time_description: '1 month ago' },
  { id: 'gr3', author_name: 'Elena Rodriguez', profile_photo_url: 'https://i.pravatar.cc/150?img=5', rating: 5, text: 'Incredible ROI. The automation systems they integrated saved us over 40 hours a week in manual operations. Highly recommended.', relative_time_description: '3 months ago' }
];

export const getInstagramFeed = async (req, res) => {
  try {
    const tokenSetting = await Setting.findOne({ key: 'instagram_access_token' });
    const token = tokenSetting?.value;

    if (!token) {
      console.log('No Instagram token found, returning dummy data');
      return res.json({ success: true, isDummy: true, data: DUMMY_INSTAGRAM_FEED });
    }

    // Try fetching real data from Meta Graph API
    try {
      const response = await axios.get(`https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,permalink,thumbnail_url&access_token=${token}&limit=6`);
      
      const feed = response.data.data.map(item => ({
        id: item.id,
        type: item.media_type,
        media_url: item.media_type === 'VIDEO' ? (item.thumbnail_url || item.media_url) : item.media_url,
        permalink: item.permalink,
        caption: item.caption || ''
      }));

      return res.json({ success: true, isDummy: false, data: feed });
    } catch (apiError) {
      console.error('Instagram API Error:', apiError.message);
      // Fallback to dummy if API request fails (expired token, etc)
      return res.json({ success: true, isDummy: true, error: 'API Error, using fallback', data: DUMMY_INSTAGRAM_FEED });
    }

  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

export const getGoogleReviews = async (req, res) => {
  try {
    const apiKeySetting = await Setting.findOne({ key: 'google_api_key' });
    const placeIdSetting = await Setting.findOne({ key: 'google_place_id' });
    
    const apiKey = apiKeySetting?.value;
    const placeId = placeIdSetting?.value;

    if (!apiKey || !placeId) {
      console.log('No Google API credentials found, returning dummy data');
      return res.json({ success: true, isDummy: true, data: DUMMY_GOOGLE_REVIEWS });
    }

    try {
      const response = await axios.get(`https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=reviews,rating,user_ratings_total&key=${apiKey}`);
      
      if (response.data.status === 'OK' && response.data.result.reviews) {
        // Filter out low ratings, sort by time (API usually returns top 5)
        const reviews = response.data.result.reviews
          .filter(r => r.rating >= 4)
          .map(r => ({
            id: r.time, // Using timestamp as ID
            author_name: r.author_name,
            profile_photo_url: r.profile_photo_url,
            rating: r.rating,
            text: r.text,
            relative_time_description: r.relative_time_description
          }));
        
        return res.json({ 
          success: true, 
          isDummy: false, 
          overall_rating: response.data.result.rating,
          total_reviews: response.data.result.user_ratings_total,
          data: reviews 
        });
      }
      throw new Error(response.data.status);
    } catch (apiError) {
      console.error('Google Places API Error:', apiError.message);
      return res.json({ success: true, isDummy: true, error: 'API Error, using fallback', data: DUMMY_GOOGLE_REVIEWS });
    }

  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
