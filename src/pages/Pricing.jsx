import PricingCard from '../components/PricingCard';

function Pricing() {
  const plans = [
    {
      title: 'Free',
      price: '$0',
      features: [
        'Up to 200 Monthly Active Users',
        '1M transactions/month',
        'All features included',
        'Community support',
        'No credit card required'
      ],
      buttonText: 'Start Free',
      buttonStyle: 'w-full btn-outline'
    },
    {
      title: 'Pro',
      price: '$49',
      features: [
        'Up to 1,000 Monthly Active Users',
        '10M transactions/month',
        'All features included',
        'Email support',
        'Advanced analytics',
        'Custom retention'
      ],
      highlight: true,
      buttonText: 'Start Pro Trial'
    },
    {
      title: 'Enterprise',
      price: 'Custom',
      features: [
        'Unlimited Monthly Active Users',
        'Custom transaction volume',
        'All features included',
        '24/7 phone support',
        'Dedicated account manager',
        'Custom SLA',
        'On-premise deployment'
      ],
      buttonText: 'Contact Sales',
      buttonStyle: 'w-full btn-outline'
    }
  ];

  const addOns = [
    {
      name: 'AI Moderation',
      description: 'Advanced content moderation with AI',
      price: 'From $99/month'
    },
    {
      name: 'Functions',
      description: 'Serverless compute on the edge',
      price: 'Pay as you go'
    },
    {
      name: 'Message Persistence',
      description: 'Extended message history storage',
      price: 'From $29/month'
    },
    {
      name: 'Support Packages',
      description: 'Premium support options',
      price: 'Custom pricing'
    }
  ];

  return (
    <div>
      <div className="bg-gradient-to-br from-blue-600 to-purple-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-6">Simple, Transparent Pricing</h1>
            <p className="text-xl max-w-3xl mx-auto">
              Start free and scale as you grow. No hidden fees, no surprises.
            </p>
          </div>
        </div>
      </div>

      <div className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <PricingCard key={index} {...plan} />
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600">
              All plans include access to our global infrastructure with 99.999% uptime SLA
            </p>
          </div>
        </div>
      </div>

      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Add-ons and Extensions
            </h2>
            <p className="text-xl text-gray-600">
              Enhance your plan with additional features
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {addOns.map((addon, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-200"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {addon.name}
                </h3>
                <p className="text-gray-600 mb-4">
                  {addon.description}
                </p>
                <p className="text-primary font-bold text-xl">
                  {addon.price}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-white mb-3">
                What counts as a Monthly Active User?
              </h3>
              <p className="text-gray-400">
                A Monthly Active User (MAU) is a unique user who connects to PubNub at least once during a calendar month.
              </p>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-white mb-3">
                Can I change plans anytime?
              </h3>
              <p className="text-gray-400">
                Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.
              </p>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-white mb-3">
                What happens if I exceed my limits?
              </h3>
              <p className="text-gray-400">
                We'll notify you before you hit your limits. You can upgrade your plan or purchase additional capacity.
              </p>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-white mb-3">
                Is there a long-term contract?
              </h3>
              <p className="text-gray-400">
                No contracts required for Free and Pro plans. Enterprise plans can be customized to your needs.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-pink-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to get started?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of developers building real-time applications
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary text-lg">
              Start Building Free
            </button>
            <button className="btn-secondary text-lg">
              Talk to Sales
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
