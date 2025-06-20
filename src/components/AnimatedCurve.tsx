import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AnimatedCurve = () => {
  const curveRef = useRef<SVGPathElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (curveRef.current) {
      const path = curveRef.current;
      const pathLength = path.getTotalLength();

      // Set initial state
      gsap.set(path, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
      });

      // Animate on scroll - trigger based on document body
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 3,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
          invalidateOnRefresh: true,
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-10 opacity-20"
    >
      <svg
        width="600"
        height="800"
        viewBox="0 0 600 800"
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          ref={curveRef}
          d="M 50 150 
             Q 200 250, 300 450 
             Q 350 550, 300 600 
             Q 250 650, 200 550 
             Q 150 450, 350 350 
             Q 500 300, 550 400
             Q 580 500, 520 600
             Q 450 700, 400 650"
          fill="none"
          stroke="black"
          strokeWidth="25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export default AnimatedCurve;
