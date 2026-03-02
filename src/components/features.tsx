import { Target, Users, TrendingUp, Calendar } from "lucide-react";

export function Features() {
  const features = [
    {
      icon: Target,
      title: "Set Goals",
      description:
        "Track your daily dhikr and spiritual practices with personalized goals",
    },
    {
      icon: Users,
      title: "Join Groups",
      description:
        "Connect with friends and family for friendly competition and mutual encouragement",
    },
    {
      icon: TrendingUp,
      title: "Track Progress",
      description:
        "Visualize your spiritual journey with detailed statistics and insights",
    },
    {
      icon: Calendar,
      title: "Ramadan Ready",
      description:
        "Special features designed to help you make the most of blessed times",
    },
  ];

  return (
    <section className="py-24 px-6 bg-[#faf9f7]">
      <div className="max-w-6xl mx-auto">
        <h2
          className="text-5xl lg:text-6xl text-center mb-4"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
            color: "#3a3a3a",
          }}
        >
          Why Wird?
        </h2>
        <p
          className="text-lg text-gray-600 text-center mb-16 max-w-2xl mx-auto"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Everything you need to build consistent spiritual habits
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-full bg-linear-to-br from-[#d4a574] to-[#b8935f] flex items-center justify-center mb-4">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3
                  className="text-xl mb-2"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    color: "#3a3a3a",
                  }}
                >
                  {feature.title}
                </h3>
                <p
                  className="text-gray-600"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
