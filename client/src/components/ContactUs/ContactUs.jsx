import { FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";

function ContactUs() {
  return (
    <div className="bg-gray-50 py-12">
      <main className="container mx-auto px-6 lg:px-16">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800">
            Contact <span className="text-[#8B4513]">Us</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-3">
            Reach out to us for more information or to schedule a farm visit.
          </p>
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Contact Form */}
          <div className="w-full lg:w-1/2 bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-semibold mb-6 text-gray-800">
              Get In Touch
            </h3>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#8B4513]"
                  placeholder="Your name"
                  required
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-gray-700 mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#8B4513]"
                  placeholder="Your phone number"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  rows="5"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#8B4513]"
                  placeholder="Your message"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-[#8B4513] text-white font-bold py-3 px-6 rounded-lg hover:bg-[#6a3410] transition duration-300 w-full"
              >
                Submit Message
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="w-full lg:w-1/2 space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-semibold mb-6 text-gray-800">
                Contact Information
              </h3>

              {/* Address */}
              <div className="flex items-start mb-6">
                <div className="bg-[#8B4513] text-white rounded-full w-12 h-12 flex items-center justify-center mr-4">
                  <FaMapMarkerAlt size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Address</h4>
                  <p className="text-gray-600">
                    123 Farm Road, Poultry District, Country - 12345
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start mb-6">
                <div className="bg-[#8B4513] text-white rounded-full w-12 h-12 flex items-center justify-center mr-4">
                  <FaPhone size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Phone</h4>
                  <p className="text-gray-600">+1 (123) 456-7890</p>
                  <p className="text-gray-600">+1 (987) 654-3210</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start">
                <div className="bg-[#8B4513] text-white rounded-full w-12 h-12 flex items-center justify-center mr-4">
                  <FaEnvelope size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Email</h4>
                  <p className="text-gray-600">info@poultrycrestfarms.com</p>
                  <p className="text-gray-600">sales@poultrycrestfarms.com</p>
                </div>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <iframe
                title="PoultryCrest Farms Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.086426481498!2d-122.41941518468134!3d37.77492927975983!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c5b5fbd81%3A0x4a0d8f52d0e0f3a6!2sFarm%20House!5e0!3m2!1sen!2sus!4v1611111111111"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default ContactUs;