function Developer() {
  const sdks = [
    { name: 'JavaScript', icon: '🟨', status: 'Latest: v5.2.0' },
    { name: 'Swift', icon: '🍎', status: 'Latest: v7.0.0' },
    { name: 'Kotlin', icon: '🤖', status: 'Latest: v8.1.0' },
    { name: 'Python', icon: '🐍', status: 'Latest: v6.5.0' },
    { name: 'Java', icon: '☕', status: 'Latest: v9.0.0' },
    { name: 'C#', icon: '💜', status: 'Latest: v6.0.0' },
    { name: 'Ruby', icon: '💎', status: 'Latest: v5.3.0' },
    { name: 'Go', icon: '🔵', status: 'Latest: v7.2.0' }
  ];

  const resources = [
    {
      title: 'Documentation',
      description: 'Comprehensive guides and API references',
      icon: '📚',
      link: 'View Docs'
    },
    {
      title: 'Tutorials',
      description: 'Step-by-step tutorials for common use cases',
      icon: '🎓',
      link: 'Start Learning'
    },
    {
      title: 'Code Samples',
      description: 'Ready-to-use code examples in multiple languages',
      icon: '💻',
      link: 'Browse Samples'
    },
    {
      title: 'API Reference',
      description: 'Complete API documentation for all SDKs',
      icon: '📖',
      link: 'View API Docs'
    },
    {
      title: 'Community',
      description: 'Join our developer community forum',
      icon: '👥',
      link: 'Join Community'
    },
    {
      title: 'Blog',
      description: 'Technical articles and best practices',
      icon: '✍️',
      link: 'Read Blog'
    }
  ];

  const quickStart = [
    {
      step: '1',
      title: 'Sign Up',
      description: 'Create your free PubNub account'
    },
    {
      step: '2',
      title: 'Get Keys',
      description: 'Obtain your publish and subscribe keys'
    },
    {
      step: '3',
      title: 'Choose SDK',
      description: 'Select your preferred language/platform'
    },
    {
      step: '4',
      title: 'Build',
      description: 'Start building real-time features'
    }
  ];

  return (
    <div>
      <div className="bg-gradient-to-br from-green-600 to-blue-600 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-6">Developer Resources</h1>
            <p className="text-xl max-w-3xl mx-auto mb-8">
              Everything you need to build real-time applications. From SDKs to documentation, we've got you covered.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-3 rounded-lg transition-all duration-300">
                View Documentation
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 font-semibold px-8 py-3 rounded-lg transition-all duration-300">
                Get API Keys
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              SDKs for Every Platform
            </h2>
            <p className="text-xl text-gray-600">
              Native SDKs for your favorite languages and frameworks
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {sdks.map((sdk, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all border border-gray-200 text-center cursor-pointer"
              >
                <div className="text-5xl mb-3">{sdk.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {sdk.name}
                </h3>
                <p className="text-sm text-gray-600">{sdk.status}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-gray-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Developer Resources
            </h2>
            <p className="text-xl text-gray-600">
              Learn, build, and get support
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources.map((resource, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-200"
              >
                <div className="text-5xl mb-4">{resource.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {resource.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {resource.description}
                </p>
                <a href="#" className="text-primary font-semibold hover:underline">
                  {resource.link} →
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Quick Start Guide
            </h2>
            <p className="text-xl text-gray-400">
              Get up and running in minutes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {quickStart.map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-primary w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button className="btn-primary text-lg">
              Start Building Now
            </button>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-pink-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Need Help Getting Started?
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  Our developer support team is here to help you succeed. Get answers to your questions and technical guidance.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center text-gray-700">
                    <svg className="w-6 h-6 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    24/7 Community Support
                  </li>
                  <li className="flex items-center text-gray-700">
                    <svg className="w-6 h-6 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Email Support on Paid Plans
                  </li>
                  <li className="flex items-center text-gray-700">
                    <svg className="w-6 h-6 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Dedicated Support for Enterprise
                  </li>
                </ul>
              </div>
             <div className="relative max-w-lg mx-auto">
  {/* Gradient Border */}
  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 via-cyan-500 to-blue-600 rounded-2xl blur-sm opacity-70"></div>

  {/* Card */}
  <div className="relative bg-white/10 backdrop-blur-2xl rounded-2xl p-10 text-white border border-white/20 shadow-2xl">
    
    <h3 className="text-3xl font-bold mb-2 text-center tracking-wide">
      Contact Support
    </h3>

    <p className="text-gray-200 text-center mb-8">
      Our team is here to help you 24/7.
    </p>

    <form className="space-y-6">
      
      {/* Name */}
      <input
        type="text"
        placeholder="Your Name"
        className="w-full px-4 py-3 rounded-lg bg-white/80 text-gray-900 
        focus:outline-none focus:ring-2 focus:ring-cyan-400 
        focus:scale-[1.02] transition-all duration-300 shadow-sm"
      />

      {/* Email */}
      <input
        type="email"
        placeholder="Your Email"
        className="w-full px-4 py-3 rounded-lg bg-white/80 text-gray-900 
        focus:outline-none focus:ring-2 focus:ring-cyan-400 
        focus:scale-[1.02] transition-all duration-300 shadow-sm"
      />

      {/* Message */}
      <textarea
        placeholder="How can we help?"
        rows="4"
        className="w-full px-4 py-3 rounded-lg bg-white/80 text-gray-900 
        resize-none focus:outline-none focus:ring-2 
        focus:ring-cyan-400 focus:scale-[1.02] 
        transition-all duration-300 shadow-sm"
      ></textarea>

      {/* Button */}
      <button
        type="submit"
        className="w-full bg-gradient-to-r from-emerald-500 to-blue-600 
        hover:from-blue-600 hover:to-emerald-500 
        text-white font-semibold px-6 py-3 rounded-lg 
        transition-all duration-300 shadow-lg 
        hover:scale-105 active:scale-95">
        Send Message
      </button>
    </form>
  </div>
</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Developer;
