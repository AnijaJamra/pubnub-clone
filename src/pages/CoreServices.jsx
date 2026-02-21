function CoreServices() {
  const services = [
    {
      title: 'Pub/Sub Messaging',
      description: 'Ultra-low latency message delivery across any device, anywhere in the world.',
      features: ['Real-time message delivery', 'Global scale', 'Channel management', 'Message filtering']
    },
    {
      title: 'Message Persistence',
      description: 'Store and retrieve message history for offline users and compliance.',
      features: ['Message history', 'Offline sync', 'Compliance support', 'Custom retention']
    },
    {
      title: 'Presence',
      description: 'Track user online/offline status and location in real-time.',
      features: ['User state tracking', 'Occupancy monitoring', 'Join/leave events', 'Custom metadata']
    },
    {
      title: 'Functions',
      description: 'Run serverless code on PubNub edge network for real-time logic.',
      features: ['Event handlers', 'Data transformation', 'API integration', 'Custom workflows']
    },
    {
      title: 'App Context',
      description: 'Store and sync application data across devices and users.',
      features: ['User metadata', 'Channel metadata', 'Memberships', 'Real-time sync']
    },
    {
      title: 'Push Notifications',
      description: 'Deliver mobile push notifications via APNS and FCM.',
      features: ['iOS support', 'Android support', 'Badge management', 'Silent push']
    }
  ];

  return (
    <div>
      <div className="bg-purple-500 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-6">Core Services</h1>
            <p className="text-xl max-w-3xl mx-auto">
              The foundation of real-time communication. Build powerful applications with our core platform services.
            </p>
          </div>
        </div>
      </div>

      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything you need to build real-time apps
            </h2>
            <p className="text-xl text-gray-600">
              Powerful APIs and SDKs that scale from prototype to production
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all border border-gray-200"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <svg className="w-5 h-5 text-primary mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-gray-900 to-gray-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="text-4xl font-bold mb-6">
                Built for scale and reliability
              </h2>
              <p className="text-xl text-gray-300 mb-6">
                PubNub's infrastructure is designed to handle millions of concurrent connections with sub-100ms latency worldwide.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-primary mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-lg">99.999% SLA with automatic failover</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-primary mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-lg">15+ global data centers</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-primary mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-lg">HIPAA, GDPR, and SOC 2 compliant</span>
                </li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Start building today
              </h3>
              <p className="text-gray-600 mb-6">
                Get started with our core services and scale as you grow.
              </p>
              <button className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors w-full mb-4">
                Create Free Account
              </button>
              <button className="btn-outline hover:bg-red-700 w-full">
                View Documentation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CoreServices;
