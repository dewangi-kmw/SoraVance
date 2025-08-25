"use client";
import { useState, useRef, useEffect } from "react";
import AnimatedText from "@/components/AnimatedText";

const AccordionItem = ({ title, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentRef = useRef(null);

  // smooth height animation
  const [height, setHeight] = useState("0px");

  useEffect(() => {
    if (isOpen) {
      setHeight(`${contentRef.current.scrollHeight}px`);
    } else {
      setHeight("0px");
    }
  }, [isOpen]);

  return (
    <div className="flex flex-col gap-3 pb-3 xl:pb-10 border-b-4 border-white w-full">
      {/* Heading */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-left text-lg xl:text-3xl italic focus:outline-none flex justify-between items-center cursor-pointer"
      >
        {title}
        {/* <span className="ml-2 text-xl">{isOpen ? "−" : "+"}</span> */}
      </button>

      {/* Content with smooth expand/collapse */}
      <div
        ref={contentRef}
        style={{
          maxHeight: height,
          transition: "max-height 0.5s ease, opacity 0.5s ease",
          opacity: isOpen ? 1 : 0,
          overflow: "hidden",
        }}
      >
        <AnimatedText>
          <div className="text-sm xl:text-xl">{children}</div>
        </AnimatedText>
      </div>
    </div>
  );
};

export default AccordionItem;
