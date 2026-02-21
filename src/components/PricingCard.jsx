function PricingCard({ title, price, features, highlight, buttonText, buttonStyle }) {
  return (
    <div className={`rounded-xl p-8 ${highlight ? 'bg-primary text-white shadow-2xl scale-105' : 'bg-white shadow-lg'}`}>
      <h3 className={`text-2xl font-bold mb-2 ${highlight ? 'text-white' : 'text-gray-900'}`}>
        {title}
      </h3>
      <div className="mb-6">
        <span className={`text-5xl font-bold ${highlight ? 'text-white' : 'text-gray-900'}`}>
          {price}
        </span>
        {price !== 'Custom' && (
          <span className={`text-lg ${highlight ? 'text-pink-100' : 'text-gray-600'}`}>/month</span>
        )}
      </div>
      <ul className="space-y-4 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <svg
              className={`w-6 h-6 mr-2 flex-shrink-0 ${highlight ? 'text-white' : 'text-primary'}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className={highlight ? 'text-white' : 'text-gray-600'}>{feature}</span>
          </li>
        ))}
      </ul>
      <button className={buttonStyle || (highlight ? 'w-full bg-white text-primary hover:bg-gray-100 font-semibold px-6 py-3 rounded-lg transition-all duration-300' : 'w-full btn-primary')}>
        {buttonText || 'Get Started'}
      </button>
    </div>
  );
}

export default PricingCard;
