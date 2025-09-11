import React from 'react';

const TrustSection = () => {
  const securityBadges = [
    {
      name: 'SSL Secure',
      icon: '/assets/images/SSL-Badge.png',
      description: '256-bit SSL encryption'
    },
    {
      name: 'Privacy Compliant',
      icon: '/assets/images/CCPA.png',
      description: 'GDPR & CCPA Compliant'
    },
    {
      name: 'Secure Payments',
      icon: '/assets/images/PCI.png',
      description: 'PCI DSS Compliant'
    }
  ];

  return (
    <section className="bg-white py-16" id="trust-section">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-[#4A1C78] mb-3">Trusted by Users Worldwide</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Your voice and data are secure with SLY. We use industry-leading security standards to protect your information.
          </p>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-8 mb-12">
          {/* Company Trust Logos */}
          <img 
            src="/assets/images/HubSpot.png" 
            alt="Trusted Company" 
            className="h-10 w-24 object-contain opacity-70 hover:opacity-100 transition-opacity"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://placehold.co/120x30/e2e8f0/a0aec0?text=Partner";
            }}
          />
          <img 
            src="/assets/images/Grammarly.png" 
            alt="Trusted Company" 
            className="h-10 w-24 object-contain opacity-70 hover:opacity-100 transition-opacity"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://placehold.co/120x30/e2e8f0/a0aec0?text=Partner";
            }}
          />
          <img 
            src="/assets/images/Company=Medium.png" 
            alt="Trusted Company" 
            className="h-10 w-24 object-contain opacity-70 hover:opacity-100 transition-opacity"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://placehold.co/120x30/e2e8f0/a0aec0?text=Partner";
            }}
          />
          <img 
            src="/assets/images/Slack.png" 
            alt="Trusted Company" 
            className="h-10 w-24 object-contain opacity-70 hover:opacity-100 transition-opacity"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://placehold.co/120x30/e2e8f0/a0aec0?text=Partner";
            }}
          />
        </div>

        {/* Security Badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {securityBadges.map((badge, index) => (
            <div 
              key={index} 
              className="bg-gray-50 p-6 rounded-xl flex flex-col items-center text-center hover:shadow-md transition-shadow"
            >
              <div className="mb-4 bg-white p-3 rounded-full">
                <img 
                  src={badge.icon} 
                  alt={badge.name} 
                  className="h-10 w-10 object-contain"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://placehold.co/40x40/e2e8f0/a0aec0?text=${badge.name.charAt(0)}`;
                  }}
                />
              </div>
              <h3 className="font-semibold text-lg mb-1">{badge.name}</h3>
              <p className="text-gray-600 text-sm">{badge.description}</p>
            </div>
          ))}
        </div>

        {/* Certification Statement */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            SLY is committed to maintaining the highest standards of security and privacy. 
            Our infrastructure is regularly audited and certified by independent security experts.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;