import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AnimatedCurve = () => {
  const curveRef = useRef<SVGPathElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (curveRef.current && containerRef.current) {
      const path = curveRef.current;
      const pathLength = path.getTotalLength();

      // Set initial state
      gsap.set(path, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
      });

      // Animate on scroll
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 2,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          end: "bottom 20%",
          scrub: 1,
        },
      });
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-10 opacity-10"
    >
      <svg
        width="500"
        height="700"
        viewBox="0 0 500 700"
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          ref={curveRef}
          d="M 0 100 
             Q 150 200, 250 400 
             Q 300 500, 250 550 
             Q 200 600, 150 500 
             Q 100 400, 300 300 
             Q 450 250, 500 350"
          fill="none"
          stroke="black"
          strokeWidth="30"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

export default AnimatedCurve;
