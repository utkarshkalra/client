import React from "react";

interface StatCardProps {
  title: string;
  description: string;
  highlight?: string;
  className?: string;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  description,
  highlight,
  className = "",
}) => {
  return (
    <div
      className={`bg-white border border-gray-200 rounded-xl p-6 ${className}`}
    >
      <p className="text-gray-700 mb-2">
        {description}
        {highlight && (
          <span className="text-orange-500 font-semibold"> {highlight}</span>
        )}
      </p>
      {title && (
        <a
          href="#"
          className="text-gray-600 hover:text-gray-800 transition-colors duration-200 text-sm"
        >
          Learn more
        </a>
      )}
    </div>
  );
};

interface StatsProps {
  className?: string;
}

const Stats: React.FC<StatsProps> = ({ className = "" }) => {
  const statsData = [
    {
      description:
        "We have already helped millions of people manage their finance and get",
      highlight: "60% more profit",
      title: "Learn more",
    },
    {
      description: "4.9 ★ Top-rated",
      highlight: "",
      title: "",
    },
  ];

  return (
    <section className={`py-16 ${className}`}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {statsData.map((stat, index) => (
            <StatCard
              key={index}
              title={stat.title}
              description={stat.description}
              highlight={stat.highlight}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
