"use client";

import { useRef, useState } from "react";

const BentoTilt = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const [transformStyle, setTransformStyle] = useState("");

  const itemRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!itemRef.current) return;

    // Glitched Style 😂
    // setTransformStyle(
    //   `perspective(1000px) rotateY(${
    //     (e.clientY / itemRef.current.offsetLeft -
    //       itemRef.current.offsetWidth / 2) /
    //     10
    //   }deg) rotateX(${
    //     (itemRef.current.offsetTop +
    //       itemRef.current.offsetHeight / 2 -
    //       e.clientY) /
    //     10
    //   }deg)`
    // );

    const { left, top, width, height } =
      itemRef.current.getBoundingClientRect();

    const relativeX = (e.clientX - left) / width;
    const relativeY = (e.clientY - top) / height;

    const rotateX = (relativeY - 0.5) * 20;
    const rotateY = (relativeX - 0.5) * -20;
    setTransformStyle(
      `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(0.95, 0.95, 0.95)`
    );
  };

  const handleMouseLeave = () => {
    setTransformStyle("");
  };

  return (
    <div
      className={`${className}`}
      ref={itemRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle }}
    >
      {children}
    </div>
  );
};

export default BentoTilt;
