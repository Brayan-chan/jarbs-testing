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
        width="800"
        height="1000"
        viewBox="0 0 800 1000"
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          ref={curveRef}
          d="M 100 200 
             Q 300 350, 400 600 
             Q 450 750, 400 800 
             Q 350 850, 300 750 
             Q 200 600, 500 500 
             Q 650 450, 700 550
             Q 750 650, 680 750
             Q 600 850, 550 800"
          fill="none"
          stroke="black"
          strokeWidth="30"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export default AnimatedCurve;
