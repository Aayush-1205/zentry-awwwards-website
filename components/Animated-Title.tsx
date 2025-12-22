"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

const AnimatedTitle = ({
  title,
  containerClass,
  sectionId = "",
}: {
  title: string;
  containerClass: string;
  sectionId?: string;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const context = gsap.context(() => {
      const titleAnimation = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "100 bottom",
          end: "center bottom",
          toggleActions: "play none none reverse",
        },
      });

      titleAnimation.to(".animated-word", {
        opacity: 1,
        transform: "translate3d(0, 0, 0) rotateY(0deg) rotateX(0deg)",
        stagger: 0.02,
        duration: 0.5,
        ease: "power2.inOut",
      });
    }, containerRef);

    return () => context.revert();
  }, []);

  return (
    <div
      id={sectionId}
      ref={containerRef}
      className={`animated-title special-font ${containerClass}`}
    >
      {title.split("<br />").map((l, i) => (
        <div
          key={i}
          className="flex-center max-w-full flex-wrap gap-2 px-10 md:gap-3"
        >
          {l.split(" ").map((word, index) => (
            <span
              key={index}
              className="animated-word"
              dangerouslySetInnerHTML={{ __html: word }}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default AnimatedTitle;
