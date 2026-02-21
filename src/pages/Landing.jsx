import Hero from '../components/Hero';
import FeatureSection from '../components/FeatureSection';

function Landing() {
  const industries = [
    { name: 'Sports, Media, Entertainment', metric: '212m requests/min', icon: '📺' },
    { name: 'Gaming', metric: 'over 35,000,000 monthly players', icon: '🎮' },
    { name: 'Digital Healthcare', metric: '3,693,600 patients/month', icon: '🏥' },
    { name: 'eCommerce', metric: '87,000,000 monthly bids', icon: '🛒' },
    { name: 'Fintech', metric: '10,132,000 monthly transactions', icon: '💰' },
    { name: 'Transport & Delivery', metric: '137,700,000 deliveries/month', icon: '🚚' }
  ];

  const products = [
    {
      title: 'In-App Messaging',
      description: 'Combine Pub/Sub with persistence, file sharing, and 3rd party integrations to boost engagement.',
    },
    {
      title: 'Presence',
      description: 'Real-time awareness to seamlessly monitor and manage user activity & engagement.',
    },
    {
      title: 'PubNub Chat',
      description: 'Chat development simplified with SDKs, UI Templates, & moderation tools.',
    },
    {
      title: 'Live Analytics',
      description: 'Real-time analytics and decisioning with no-code tools for rapid responses.',
    },
    {
      title: 'AI Chat Moderation',
      description: 'Block toxic messages in real time to protect your community and brand.',
    },
    {
      title: 'Mobile Push Notifications',
      description: 'Deliver immediate updates using APNS & FCM.',
    }
  ];

  const stats = [
    { number: '800M', label: 'DEVICES' },
    { number: '2000+', label: 'CUSTOMERS' },
    { number: '3T', label: 'API TRANSACTIONS/MONTH' },
    { number: '<30ms', label: 'LATENCY' }
  ];

  return (
    <div>
      <Hero />

      <div className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            Powering global real-time experiences in 40+ Industries
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="bg-gray-800 p-6 rounded-lg hover:bg-gray-700 transition-colors cursor-pointer"
              >
                <div className="text-4xl mb-3">{industry.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{industry.name}</h3>
                <p className="text-gray-400">{industry.metric}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <FeatureSection />

      <div className="bg-gradient-to-br from-gray-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-4">
            Featured Products & Solutions
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            Everything you need to build engaging real-time experiences
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow border border-gray-200"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {product.title}
                </h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <a href="#" className="text-primary font-semibold hover:underline">
                  Learn more →
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-blue-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              World's Largest Event-Driven Network
            </h2>
            <p className="text-xl text-pink-100">
              Globally distributed edge messaging for IoT, Mobile, and Web
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-pink-100 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-pink-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Start building real-time apps now
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Get started with PubNub for free and scale as you grow
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-red-600 text-white px-6 py-3 rounded-lg text-lg">
              Start Building Free
            </button>
            <button className="btn-secondary text-lg">
              Talk to an Expert
            </button>
          </div>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
            <div className="flex items-center">
              <svg className="w-6 h-6 text-primary mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-gray-700">Always free for up to 200 MAUs</span>
            </div>
            <div className="flex items-center">
              <svg className="w-6 h-6 text-primary mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-gray-700">No Credit Card Required</span>
            </div>
            <div className="flex items-center">
              <svg className="w-6 h-6 text-primary mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-gray-700">Every PubNub SDK available</span>
            </div>
            <div className="flex items-center">
              <svg className="w-6 h-6 text-primary mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-gray-700">100+ Integrations</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Landing;
