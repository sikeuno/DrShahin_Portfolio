import React from "react";

function Experience() {
  const experiences = [
    {
      id: 1,
      duration: "7 Years of Experience",
      position: "Assistant Professor of Commerce",
      college: "Jamal Mohamed College",
      period: "2015 - 2022",
    },
    {
      id: 2,
      duration: "2 Years of Experience",
      position: "Assistant Professor of Commerce",
      college: "ABC College",
      period: "2022 - 2024",
    },
    {
      id: 3,
      duration: "1 Year of Experience",
      position: "Senior Lecturer",
      college: "XYZ College",
      period: "2024 - 2025",
    },
  ];

  return (
    <section name="Experience" className="w-full py-16 px-5">
      <h2 className="text-3xl font-bold text-center mb-12">Experience</h2>

      <div className="max-w-3xl mx-auto">
        {/* Vertical Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1.75 top-2 bottom-2 w-0.5 bg-purple-300" />

          {/* Experience Items */}
          <div className="space-y-10">
            {experiences.map((item) => (
              <div key={item.id} className="relative flex gap-6">
                {/* Timeline Dot */}
                <div className="relative z-10 w-4 h-4 mt-1 rounded-full bg-purple-600 border-4 border-white shadow shrink-0" />

                {/* Experience Content */}
                <div className="pb-2">
                  <p className="text-purple-600 font-semibold">
                    {item.duration}
                  </p>

                  <h3 className="text-xl font-bold mt-2">{item.position}</h3>

                  <p className="text-gray-500 mt-1">{item.college}</p>

                  <p className="text-sm text-gray-400 mt-2">{item.period}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
