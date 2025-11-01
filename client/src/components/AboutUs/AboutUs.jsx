function AboutUs() {
  return (
    <div className="bg-gray-50 py-12">
      <main className="container mx-auto px-6 lg:px-16">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            About <span className="text-[#8B4513]">PoultryCrest Farms</span>
          </h2>
          <div className="w-20 h-1 bg-[#8B4513] mx-auto"></div>
        </div>

        {/* Content */}
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left Image */}
          <div className="lg:w-1/2">
            <img
              src="https://thumbs.dreamstime.com/b/hen-eggs-four-laying-its-nest-33434523.jpg"
              alt="Farm Hens"
              className="rounded-2xl shadow-lg w-full object-cover"
            />
          </div>

          {/* Right Text */}
          <div className="lg:w-1/2 space-y-6">
            <h3 className="text-2xl font-semibold text-gray-800">
              Our Legacy in Poultry Farming
            </h3>
            <p className="text-gray-600 leading-relaxed">
              At PoultryCrest Farms, we take pride in providing fresh, organic,
              and healthy poultry products. With years of expertise in poultry
              farming, our goal is to ensure sustainable and ethical practices
              that benefit both the environment and our community.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <span className="text-[#8B4513] text-xl">✔</span>
                <span className="text-gray-700">Organic & Healthy Feed</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#8B4513] text-xl">✔</span>
                <span className="text-gray-700">Eco-Friendly Poultry Houses</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#8B4513] text-xl">✔</span>
                <span className="text-gray-700">Trusted by Thousands</span>
              </li>
            </ul>

            <button className="mt-6 bg-[#8B4513] text-white px-6 py-3 rounded-xl shadow-md hover:bg-[#6a3410] transition">
              Learn More
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default AboutUs;