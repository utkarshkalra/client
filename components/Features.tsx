import React from "react";

interface FeatureProps {
  title: string;
  description: string;
  className?: string;
}

const Feature: React.FC<FeatureProps> = ({
  title,
  description,
  className = "",
}) => {
  return (
    <div className={`space-y-4 ${className}`}>
      <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
};

interface FeaturesProps {
  className?: string;
}

const Features: React.FC<FeaturesProps> = ({ className = "" }) => {
  const featuresData = [
    {
      title: "Smart Investment",
      description:
        "AI-powered investment recommendations tailored to your financial goals and risk tolerance.",
    },
    {
      title: "Secure Transactions",
      description:
        "Bank-level security with end-to-end encryption for all your financial transactions.",
    },
    {
      title: "Real-time Analytics",
      description:
        "Track your portfolio performance with real-time data and comprehensive analytics.",
    },
  ];

  return (
    <section className={`py-16 ${className}`}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Why Choose Fintech?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Experience the future of finance with our cutting-edge technology
            and user-friendly platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuresData.map((feature, index) => (
            <Feature
              key={index}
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
