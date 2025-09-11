// src/components/Testimonials.jsx
import React from 'react';

const TestimonialCard = ({ quote, name, role, avatar }) => {
  return (
    <div className="flex flex-col rounded-lg bg-white p-6 shadow-md">
      <div className="mb-4 text-xl italic text-gray-600">"{quote}"</div>
      <div className="mt-auto flex items-center">
        {avatar && (
          <div className="mr-4 h-10 w-10 overflow-hidden rounded-full">
            <img 
              src={avatar} 
              alt={`Testimonial from ${name}`}
              className="h-full w-full object-cover"
              loading="lazy"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://ui-avatars.com/api/?name=${name}&background=4A1C78&color=fff`;
              }}
            />
          </div>
        )}
        <div>
          <p className="font-semibold">{name}</p>
          <p className="text-sm text-gray-500">{role}</p>
        </div>
      </div>
    </div>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      quote: "I've used other AI tools — but this is the only one that actually sounds like me.",
      name: "Maya J.",
      role: "Product Designer",
      avatar: "/assets/images/maya.jpg"
    },
    {
      quote: "With SLY, I finally feel like I'm writing again — even when I'm not.",
      name: "Daniel K.",
      role: "Startup Founder",
      avatar: "/assets/images/daniel.jpg"
    },
    {
      quote: "The team voice feature saved us hours of editing. Now all our content has a consistent tone.",
      name: "Sarah L.",
      role: "Marketing Director",
      avatar: "/assets/images/sarah.jpg"
    }
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="mb-12 text-center text-3xl font-bold text-[#4A1C78] md:text-4xl">
          What Our Users Say
        </h2>
        
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              quote={testimonial.quote}
              name={testimonial.name}
              role={testimonial.role}
              avatar={testimonial.avatar}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;