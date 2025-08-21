import { OrbitingCircles } from "./OrbitingCircles";

export function Frameworks() {
  const skills = [
    ,
    "css3",
   
    "git",
    "html5",
    "javascript",
    "microsoft",
    "react",
   
    "tailwindcss",
    "vitejs",
   "visual studio"
  ];

  return (
    <div className="relative flex h-[15rem] w-full flex-col items-center justify-center">
      {/* Outer orbiting circle */}
      <OrbitingCircles iconSize={40}>
        {skills.map((skill, index) => (
          <Icon key={index} src={`/assets/logos/${skill}.svg`} />
        ))}
      </OrbitingCircles>

      {/* Inner orbiting circle (reverse + faster) */}
      <OrbitingCircles iconSize={25} radius={100} reverse speed={2}>
        {[...skills].reverse().map((skill, index) => (
          <Icon key={index} src={`/assets/logos/${skill}.svg`} />
        ))}
      </OrbitingCircles>
    </div>
  );
}

const Icon = ({ src }) => (
  <img
    src={src}
    alt="framework icon"
    className="duration-200 rounded-sm hover:scale-110"
  />
);
