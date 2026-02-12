import React from "react";

interface FadeInTextProps {
  text: string;
  className?: string;
}

export const FadeInText: React.FC<FadeInTextProps> = ({ text, className = "" }) => {
  return (
    <h1 className={`fade-in-text ${className}`}>
      {text.split("").map((char, i) => (
        <span key={i} style={{ animationDelay: `${i * 0.05}s` }}>
          {char}
        </span>
      ))}
    </h1>
  );
};
