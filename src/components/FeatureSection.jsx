function FeatureSection() {
  const features = [
    {
      icon: '🚀',
      title: 'Unleash creativity',
      description: 'Focus on value creation leveraging real-time APIs, SDKs and software to accelerate development.',
      link: 'Read the Docs'
    },
    {
      icon: '📈',
      title: 'Scale infinitely',
      description: 'Scalable infrastructure that provides flexible options to reach millions of concurrent users.',
      link: 'Explore the platform'
    },
    {
      icon: '🎯',
      title: 'Surpass your KPIs',
      description: 'Increase engagement and retention with real-time data analysis and automated decisioning.',
      link: 'Discover Features'
    }
  ];

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            The real-time platform behind engaging apps
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Add chat, live updates, and in-app interactivity with ultra-low-latency APIs
            and wide-ranging SDKs that scale from prototype to millions of users.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 mb-4">
                {feature.description}
              </p>
              <a href="#" className="text-primary font-semibold hover:underline">
                {feature.link} →
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FeatureSection;
