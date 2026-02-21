function Customers() {
  const customers = [
    {
      name: 'DAZN',
      industry: 'Sports & Media',
      logo: '🎬',
      description: 'Increased fan engagement with real-time chat during live sports events.',
      results: ['212M requests/min', '99.999% uptime', '5M concurrent users'],
      quote: 'PubNub enables us to deliver engaging experiences to millions of sports fans worldwide.'
    },
    {
      name: 'Peloton',
      industry: 'Fitness & Wellness',
      logo: '🚴',
      description: 'Enhanced social fitness experience with live leaderboards and real-time interactions.',
      results: ['3M+ active users', 'Sub-100ms latency', 'Global scale'],
      quote: 'Real-time connectivity is at the heart of the Peloton experience.'
    },
    {
      name: 'Nasdaq',
      industry: 'Financial Services',
      logo: '💹',
      description: 'Delivered real-time market data to traders with ultra-low latency.',
      results: ['10M+ transactions/month', '<50ms latency', 'HIPAA compliant'],
      quote: 'PubNub provides the reliability and speed our trading platform demands.'
    },
    {
      name: 'Stack Overflow',
      industry: 'Technology',
      logo: '💻',
      description: 'Improved developer collaboration with real-time notifications and updates.',
      results: ['50M+ developers', 'Global reach', 'High reliability'],
      quote: 'PubNub helps us keep our community connected and engaged.'
    },
    {
      name: 'Athenahealth',
      industry: 'Healthcare',
      logo: '🏥',
      description: 'Enabled secure, HIPAA-compliant messaging for healthcare providers and patients.',
      results: ['3.6M patients/month', 'HIPAA compliant', '99.999% SLA'],
      quote: 'Security and reliability are critical for healthcare, and PubNub delivers both.'
    },
    {
      name: 'DoorDash',
      industry: 'Delivery & Logistics',
      logo: '🚗',
      description: 'Optimized delivery logistics with real-time driver location tracking.',
      results: ['137M+ deliveries/month', 'Real-time tracking', 'Global scale'],
      quote: 'PubNub powers the real-time experiences that our customers depend on.'
    }
  ];

  const stats = [
    { number: '2000+', label: 'Customers Worldwide' },
    { number: '40+', label: 'Industries Served' },
    { number: '800M', label: 'Connected Devices' },
    { number: '3T', label: 'Messages/Month' }
  ];

  return (
    <div>
      <div className="bg-purple-600  py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-6">Customer Success Stories</h1>
            <p className="text-xl max-w-3xl mx-auto">
              See how leading companies across industries build engaging real-time experiences with PubNub
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Trusted by Industry Leaders
            </h2>
            <p className="text-xl text-gray-600">
              From startups to Fortune 500 companies
            </p>
          </div>

          <div className="space-y-12">
            {customers.map((customer, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8">
                  <div className="flex flex-col items-center justify-center text-center border-r border-gray-200">
                    <div className="text-7xl mb-4">{customer.logo}</div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {customer.name}
                    </h3>
                    <p className="text-primary font-semibold">{customer.industry}</p>
                  </div>

                  <div className="md:col-span-2">
                    <p className="text-lg text-gray-700 mb-6">
                      {customer.description}
                    </p>
                    <div className="bg-gradient-to-br from-primary to-pink-600 text-white p-6 rounded-xl mb-6">
                      <p className="text-lg italic">
                        "{customer.quote}"
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-4">
                      {customer.results.map((result, idx) => (
                        <div
                          key={idx}
                          className="bg-gray-100 px-4 py-2 rounded-lg"
                        >
                          <span className="text-gray-900 font-semibold">{result}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Industries We Serve
            </h2>
            <p className="text-xl text-gray-400">
              Real-time solutions for every vertical
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              '🎮 Gaming',
              '🏥 Healthcare',
              '💰 Fintech',
              '🛒 eCommerce',
              '📺 Media',
              '🚚 Logistics',
              '🏋️ Fitness',
              '🎓 Education',
              '🏢 Enterprise',
              '🎰 iGaming',
              '🏆 Sports',
              '💬 Social'
            ].map((industry, index) => (
              <div
                key={index}
                className="bg-gray-800 p-6 rounded-lg text-center hover:bg-gray-700 transition-colors cursor-pointer"
              >
                <div className="text-3xl mb-2">{industry.split(' ')[0]}</div>
                <div className="text-white font-semibold">{industry.split(' ')[1]}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-pink-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Join Thousands of Successful Companies
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Start building your real-time success story today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary text-lg">
              Start Building Free
            </button>
            <button className="btn-secondary text-lg">
              Schedule a Demo
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-6">
            No credit card required • Free up to 200 MAUs • Enterprise plans available
          </p>
        </div>
      </div>
    </div>
  );
}

export default Customers;
