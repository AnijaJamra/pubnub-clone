function Chat() {
  const features = [
    {
      title: 'Pre-built UI Components',
      description: 'Launch chat faster with ready-to-use React, iOS, and Android components.',
      icon: '🎨'
    },
    {
      title: 'Typing Indicators',
      description: 'Show when users are composing messages for better engagement.',
      icon: '✍️'
    },
    {
      title: 'Read Receipts',
      description: 'Track message delivery and read status across all users.',
      icon: '✅'
    },
    {
      title: 'File Sharing',
      description: 'Share images, videos, and documents within chat conversations.',
      icon: '📎'
    },
    {
      title: 'Message Reactions',
      description: 'Add emoji reactions and interactive elements to messages.',
      icon: '😊'
    },
    {
      title: 'Moderation Tools',
      description: 'AI-powered content moderation to keep conversations safe.',
      icon: '🛡️'
    }
  ];

  const useCases = [
    {
      title: 'Live Event Chat',
      description: 'Engage millions of fans with real-time chat during live sports and events.',
      image: '🏟️'
    },
    {
      title: 'Team Collaboration',
      description: 'Build Slack-like experiences with channels, threads, and mentions.',
      image: '👥'
    },
    {
      title: 'Customer Support',
      description: 'Provide instant support with agent-to-customer messaging.',
      image: '💬'
    },
    {
      title: 'Social Gaming',
      description: 'Connect players with in-game chat and social features.',
      image: '🎮'
    }
  ];

  return (
    <div>
      <div className="bg-gradient-to-br from-purple-600 to-indigo-600 py-20">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      
      {/* LEFT CONTENT */}
      <div className="text-white">
        <h1 className="text-5xl font-bold mb-6 leading-tight">
          Build Chat in Minutes, Not Months
        </h1>

        <p className="text-xl mb-8 text-purple-100">
          Complete chat SDK with UI components, moderation, and all the features 
          users expect from modern messaging apps.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <button className="bg-white text-purple-600 hover:bg-gray-100 font-semibold px-8 py-3 rounded-lg transition-all duration-300 shadow-lg">
            Start Building
          </button>

          <button className="border-2 border-white text-white hover:bg-white hover:text-purple-600 font-semibold px-8 py-3 rounded-lg transition-all duration-300">
            View Demo
          </button>
        </div>
      </div>

      {/* RIGHT CHAT CARD */}
      <div className="bg-white/20 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-white/30">
        <div className="space-y-4">
          <div className="bg-white/30 p-4 rounded-lg">
            <p className="text-white font-medium">
              👋 Welcome to the chat!
            </p>
          </div>
          <div className="bg-white/30 p-4 rounded-lg">
            <p className="text-white">
              🚀 This is a real-time message
            </p>
          </div>
          <div className="bg-purple-600 p-4 rounded-lg flex justify-center items-center">
            <p className="text-white font-semibold text-center">
              Your message here
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything you need for chat
            </h2>
            <p className="text-xl text-gray-600">
              From basic messaging to advanced features
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-200"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-gray-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Chat for every use case
            </h2>
            <p className="text-xl text-gray-600">
              Trusted by leading companies across industries
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {useCases.map((useCase, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow"
              >
                <div className="text-6xl mb-4">{useCase.image}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {useCase.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {useCase.description}
                </p>
                <a href="#" className="text-primary font-semibold hover:underline">
                  Learn more →
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-purple-600 to-indigo-600 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to add chat to your app?
          </h2>
          <p className="text-xl text-pink-100 mb-8">
            Start building with PubNub Chat SDK today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-primary hover:bg-gray-100 font-semibold px-8 py-3 rounded-lg transition-all duration-300">
              Get Started Free
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-primary font-semibold px-8 py-3 rounded-lg transition-all duration-300">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Chat;
