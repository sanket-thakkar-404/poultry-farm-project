import React from "react";
import { ShoppingCart, Tag, Drumstick, ClipboardList } from "lucide-react";
import { Link } from "react-router-dom";

// Reusable Service Card
function ServiceCard({ icon: Icon, title, description, delay, path }) {
  return (
    <Link to={path}>
      <div
        className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 p-8 text-center flex flex-col items-center cursor-pointer"
        data-aos="fade-up"
        data-aos-delay={delay}
      >
        <div className="bg-gradient-to-tr from-[#8B4513]/20 to-[#FFDAB9]/40 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
          <Icon className="text-[#8B4513]" size={36} />
        </div>
        <h3 className="text-2xl font-semibold mb-3 text-gray-800">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </Link>
  );
}

// Services Section
export default function ServicesSection() {
  const services = [
    {
      title: "Purchase Hens",
      description: "Find quality hens for your poultry needs.",
      icon: ShoppingCart,
      delay: 100,
      path: "/purchase",
    },
    {
      title: "Sell Hens",
      description: "The best prices for your poultry products.",
      icon: Tag,
      delay: 200,
      path: "/sales",
    },
    {
      title: "Feed Stock",
      description: "Premium quality feed for healthy birds.",
      icon: Drumstick,
      delay: 300,
      path: "/inventory",
    },
    {
      title: "Mortality Records",
      description: "Track and manage health statistics.",
      icon: ClipboardList,
      delay: 400,
      path: "/",
    },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-white via-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Services</h2>
          <div className="w-24 h-1 bg-[#8B4513] mx-auto rounded-full mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Comprehensive solutions for all your poultry farming needs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {services.map((service, idx) => (
            <ServiceCard key={idx} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}