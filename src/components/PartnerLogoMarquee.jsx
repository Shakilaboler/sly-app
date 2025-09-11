import React from 'react';

const PartnerLogoMarquee = () => {
  const partnerLogos = [
    {
      name: 'Partner 1',
      logo: '/assets/images/Company=Medium.png',
    },
    {
      name: 'Partner 2',
      logo: '/assets/images/Canvas.png',
    },
    {
      name: 'Partner 3',
      logo: '/assets/images/Google.png',
    },
    {
      name: 'Partner 4',
      logo: '/assets/images/Slack.png',
    },
    {
      name: 'Partner 5',
      logo: '/assets/images/Notion.png',
    },
    {
      name: 'Partner 6',
      logo: '/assets/images/Grammarly.png',
    }
  ];
  
  // Duplicate logos for seamless scrolling effect
  const duplicatedLogos = [...partnerLogos, ...partnerLogos];
  
  return (
    <div className="bg-white py-8">
      <div className="container mx-auto px-4 mb-4">
        <div className="text-center">
          <h3 className="text-lg font-medium text-gray-600">Trusted by innovative companies</h3>
        </div>
      </div>
      
      <div className="relative overflow-hidden">
        <div className="flex w-full">
          {/* First set of logos with animation */}
          <div className="flex animate-marquee whitespace-nowrap">
            {partnerLogos.map((partner, index) => (
              <div 
                key={`first-${index}`} 
                className="flex items-center justify-center mx-8"
              >
                <img
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  className="h-10 w-24 object-contain opacity-70 hover:opacity-100 transition-opacity"
                  loading="lazy"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://placehold.co/140x40/e2e8f0/a0aec0?text=${partner.name}`;
                  }}
                />
              </div>
            ))}
          </div>
          
          {/* Second set of logos with animation (for seamless loop) */}
          <div className="flex animate-marquee2 whitespace-nowrap">
            {partnerLogos.map((partner, index) => (
              <div 
                key={`second-${index}`} 
                className="flex items-center justify-center mx-8"
              >
                <img
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  className="h-10 w-24 object-contain opacity-70 hover:opacity-100 transition-opacity"
                  loading="lazy"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://placehold.co/140x40/e2e8f0/a0aec0?text=${partner.name}`;
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnerLogoMarquee;