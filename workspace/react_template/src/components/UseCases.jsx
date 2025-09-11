// src/components/UseCases.jsx
import React from 'react';

const UseCase = ({ title, description }) => (
  <div className="rounded-lg bg-white p-6 shadow-md">
    <h3 className="mb-3 text-xl font-semibold text-[#4A1C78]">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const UseCases = () => {
  const useCases = [
    {
      title: 'Professionals',
      description: 'Authentic, polished emails and updates that maintain your professional voice while saving you time.'
    },
    {
      title: 'Content Creators',
      description: 'Newsletter and post writing that still sounds like you, even when you\'re short on time or inspiration.'
    },
    {
      title: 'Students',
      description: 'Essays and applications in your own voice, helping you express your thoughts clearly and consistently. Also great for discussion posts and writing that needs both authenticity and clarity.'
    },
    {
      title: 'Teams',
      description: 'One unified tone across your content and team, ensuring brand consistency in all communications.'
    }
  ];

  return (
    <section className="bg-[#FAF5F0] py-16">
      <div className="container mx-auto px-4">
        <h2 className="mb-12 text-center text-3xl font-bold text-[#4A1C78] md:text-4xl">
          Who SLY Is For
        </h2>
        
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {useCases.map((useCase, index) => (
            <UseCase key={index} title={useCase.title} description={useCase.description} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;