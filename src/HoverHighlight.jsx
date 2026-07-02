import React, { useState } from "react";

export default function HoverHighlight({
  children,
  highlightColor = "#ffe066",
  textColor = "#000",
  duration = 250,
}) {
  const [hovered, setHovered] = useState(null);

  const words = children.split(" ");

  return (
    <span>
      {words.map((word, index) => (
        <span
          key={index}
          className="hh-word"
          style={{
            background: hovered === index ? highlightColor : "transparent",

            color: textColor,

            transition: `all ${duration}ms ease`,
          }}
          onMouseEnter={() => setHovered(index)}
          onMouseLeave={() => setHovered(null)}
        >
          {word}&nbsp;
        </span>
      ))}
    </span>
  );
}
