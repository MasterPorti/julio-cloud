import { useState, useEffect } from "react";
import { Pixelify_Sans } from "next/font/google";

const pixelify = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const navItems = [
  { name: "Inicio", section: "about" },
  { name: "Experiencia", section: "experience" },
  { name: "Proyectos", section: "projects" },
];

type MainNavProps = {
  currentSection: string;
  onSectionChange: (section: string) => void;
};

export default function MainNav({ currentSection, onSectionChange }: MainNavProps) {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-8 sm:h-10 flex justify-between bg-[#c0c0c0] py-1 px-2 sm:px-4 border-b-2 border-white">
      <div className="flex gap-1 sm:gap-2">
        {navItems.map((item) => (
          <button
            key={item.name}
            onClick={() => onSectionChange(item.section)}
            className={`${pixelify.className} text-xs sm:text-base px-1 sm:px-3 h-full bg-[#c0c0c0] cursor-pointer flex items-center gap-1 sm:gap-2 ${
              currentSection === item.section
                ? "border-2 border-b-white border-r-white"
                : "border-2 border-t-white border-l-white hover:bg-[#d4d4d4]"
            }`}
          >
            <div className={`w-2 h-2 sm:w-3 sm:h-3 hidden sm:block ${
              item.section === "about" ? "bg-[#fa5252]" :
              item.section === "experience" ? "bg-[#008081]" : "bg-[#000181]"
            }`} />
            <span>{item.name}</span>
          </button>
        ))}
      </div>
      <div
        className={`text-sm sm:text-xl sm:flex px-2 sm:px-3 h-full bg-[#c0c0c0] cursor-pointer hidden items-center gap-2 border-2 border-b-white border-r-white ${pixelify.className}`}
      >
        {currentTime}
      </div>
    </div>
  );
}
