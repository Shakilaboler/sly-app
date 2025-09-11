// src/components/Features.jsx
import React from 'react';

const FeatureCard = ({ icon, title, description }) => {
  return (
    <div className="flex flex-col items-start rounded-lg bg-white p-6 shadow-md transition-all hover:shadow-lg">
      <div className="mb-4 text-4xl">{icon}</div>
      <h3 className="mb-2 text-xl font-semibold text-[#4A1C78]">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

const Features = () => {
  const features = [
    {
      icon: '✍️',
      title: 'Train Your Voice',
      description: 'Upload past writing. SLY learns your tone and phrasing.'
    },
    {
      icon: '⚡',
      title: 'Write or Rewrite Anything',
      description: 'Draft new content or rewrite old text in your voice.'
    },
    {
      icon: '🪄',
      title: 'Stay Consistent',
      description: 'From emails to posts, your tone stays on-brand and on-point.'
    },
    {
      icon: '👥',
      title: 'Built for Individuals & Teams',
      description: 'Use one personal voice or create a shared team tone.'
    }
  ];

  return (
    <section className="bg-[#FAF5F0] py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;