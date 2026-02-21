function Hero() {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-pink-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="mb-6">
            <span className="bg-red-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
              New: Real-Time AI Integration
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Deliver the live interactivity
            <br />
            <span>your users want</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Whether it's live chat, real-time notifications, or in-app updates,
            PubNub has the platform to turn engagement into profit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className=" bg-red-600 text-lg text-white px-6 py-3 rounded-lg hover:bg-red-700 transition duration-300">
              Start Building
            </button>
            <button className="border border-gray-900 text-lg px-6 py-3 rounded-lg hover:bg-gray-100 transition duration-300">
              Contact Sales
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            Always free for up to 200 MAUs • No credit card required
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
