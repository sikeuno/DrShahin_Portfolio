import React, { useEffect, useState } from "react";
import Card from "./Card";

function Testimonial() {
  const testimonials = [
    {
      name: "Haripriyan",
      role: "Student",
      college: "SRM Arts",
      rating: "⭐⭐⭐⭐⭐",
      message: "Great learning experience!",
      image: "https://i.pravatar.cc/150?img=12",
    },
    {
      name: "Rahul",
      role: "Full Stack Developer",
      college: "ABC College",
      rating: "⭐⭐⭐⭐",
      message: "Amazing experience and support.",
      image: "https://i.pravatar.cc/150?img=11",
    },
    {
      name: "Shahin",
      role: "Assistant Professor",
      college: "Jamal Mohamed College",
      rating: "⭐⭐⭐⭐⭐",
      message: "A wonderful experience!",
      image: "https://i.pravatar.cc/150?img=47",
    },
    {
      name: "Arun",
      role: "Software Engineer",
      college: "XYZ College",
      rating: "⭐⭐⭐⭐⭐",
      message: "Very useful and informative.",
      image: "https://i.pravatar.cc/150?img=13",
    },
    {
      name: "Priya",
      role: "Student",
      college: "ABC College",
      rating: "⭐⭐⭐⭐",
      message: "Really enjoyed the experience.",
      image: "https://i.pravatar.cc/150?img=44",
    },
    {
      name: "Karthik",
      role: "Developer",
      college: "SRM College",
      rating: "⭐⭐⭐⭐⭐",
      message: "Excellent learning environment.",
      image: "https://i.pravatar.cc/150?img=15",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);

  // Responsive card count
  useEffect(() => {
    const updateCards = () => {
      if (window.innerWidth < 640) {
        setVisibleCards(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCards(2);
      } else {
        setVisibleCards(3);
      }
    };

    updateCards();
    window.addEventListener("resize", updateCards);

    return () => window.removeEventListener("resize", updateCards);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev >= testimonials.length - visibleCards ? 0 : prev + 1,
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [visibleCards, testimonials.length]);

  return (
    <section name="Testimonial" className="w-full py-12 px-4">
      <h2 className="text-3xl font-bold text-center text-purple-500 mb-10">
        What My Students Say
      </h2>

      <div className="w-full max-w-6xl mx-auto overflow-hidden">
        <div
          className="flex transition-transform duration-1000 ease-in-out"
          style={{
            width: `${(testimonials.length * 100) / visibleCards}%`,
            transform: `translateX(-${(currentIndex * 100) / testimonials.length}%)`,
          }}
        >
          {testimonials.map((student, index) => (
            <div
              key={index}
              className="shrink-0 px-3"
              style={{
                width: `${100 / testimonials.length}%`,
              }}
            >
              <Card {...student} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonial;
