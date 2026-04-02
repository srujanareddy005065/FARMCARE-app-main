import { Link } from 'react-router-dom';

const features = [
  { icon: '🌿', title: 'Disease Detection', desc: 'Upload a photo of your crop to instantly detect diseases with AI.', link: '/disease' },
  { icon: '🦟', title: 'Pest Identification', desc: 'Identify harmful pests and get actionable control advice.', link: '/pest' },
  { icon: '🧪', title: 'Soil Analysis', desc: 'Enter your soil parameters and get crop recommendations.', link: '/soil' },
  { icon: '📈', title: 'Price Prediction', desc: 'Get live market prices for any crop across India.', link: '/price' },
  { icon: '🌾', title: 'Land Leasing', desc: 'List or find farmland for lease in your area.', link: '/land' },
  { icon: '🚜', title: 'Equipment Rental', desc: 'Rent or offer farming equipment to fellow farmers.', link: '/equipment' },
  { icon: '💬', title: 'Community Forum', desc: 'Ask questions and share knowledge with other farmers.', link: '/community' },
  { icon: '💰', title: 'Financial Schemes', desc: 'Discover government schemes and subsidies available to you.', link: '/schemes' },
];

export default function Landing() {
  return (
    <div>
      <div className="bg-green-700 text-white text-center py-20 px-6">
        <h1 className="text-5xl font-bold mb-4">Welcome to FarmCare</h1>
        <p className="text-xl text-green-100 max-w-2xl mx-auto mb-8">
          Your AI-powered farm management platform. Detect diseases, analyze soil, find market prices, and connect with your farming community.
        </p>
        <div className="flex justify-center gap-4">
          <Link to="/register" className="bg-white text-green-700 px-6 py-3 rounded-lg font-bold hover:bg-green-50 text-lg">Get Started Free</Link>
          <Link to="/schemes" className="border-2 border-white text-white px-6 py-3 rounded-lg font-bold hover:bg-green-600 text-lg">View Schemes</Link>
        </div>
      </div>
      <div className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Everything a Farmer Needs</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <Link to={f.link} key={f.title} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md hover:border-green-300 transition text-center">
              <div className="text-4xl mb-3">{f.icon}</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500">{f.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
