"use client";
import { useEffect, useRef, useState } from "react";

export default function AnimatedText({ children, className = "" }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          setIsVisible(false); // reset when scrolled out
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -50px 0px" }

    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <span
      ref={ref}
      className={`inline-block fade-in-up ${isVisible ? "show" : ""} ${className}`}
    >
      {children}
    </span>
  );
}
