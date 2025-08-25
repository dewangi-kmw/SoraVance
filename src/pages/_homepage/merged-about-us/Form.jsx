import AnimatedText from "@/components/AnimatedText";
import BorderButton from "@/components/buttons/BorderButton";
import FilledButton from "@/components/buttons/FilledButton";
import React from "react";

const Form = () => {
  return (

    <div className="h-full bg-[url('/assets/bg-gradient.png')] bg-cover bg-center bg-fixed text-white content-container">
      <div className="flex flex-col gap-12 text-start xl:w-8/12 mx-auto">

          <div className="flex flex-col gap-5">

          {/* Headline */}
        <div className="text-2xl xl:text-5xl leading-8 xl:leading-14">
          When the Stakes Are Real,
          <br />
          We’re the Right Partner.
        </div>

        {/* Subheadline */}
              <AnimatedText>

        <div className="text-md xl:text-xl">
        Schedule a call or initiate a Strategy Sprint — let’s map your next frontier.

        </div>
              </AnimatedText>
          </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 xl:gap-10">

          <div className="border-b xl:border-b-2 border-stone-500 p-2 w-full">

              <input className="text-white placeholder:text-stone-500 text-sm xl:text-xl placeholder:text-sm xl:placeholder:text-xl outline-none" placeholder="Your name*"/> 

          </div>
          <div className="border-b xl:border-b-2 border-stone-500 p-2 w-full">

              <input className="text-white placeholder:text-stone-500 text-sm xl:text-xl placeholder:text-sm xl:placeholder:text-xl outline-none" placeholder="Email Address*"/> 

          </div>
          <div className="border-b xl:border-b-2 border-stone-500 p-2 w-full">

              <input className="text-white placeholder:text-stone-500 text-sm xl:text-xl placeholder:text-sm xl:placeholder:text-xl outline-none" placeholder="Mobile Number*"/> 

          </div>
          <div className="border-b xl:border-b-2 border-stone-500 p-2 w-full">

              <input className="text-white placeholder:text-stone-500 text-sm xl:text-xl placeholder:text-sm xl:placeholder:text-xl outline-none" placeholder="Location"/> 

          </div>
          <div className="border-b xl:border-b-2 border-stone-500 pb-10 xl:pb-30 xl:col-span-2 w-full">

              <input className="text-white placeholder:text-stone-500 text-sm xl:text-xl placeholder:text-sm xl:placeholder:text-xl outline-none" placeholder="Type your message"/> 

          </div>

        </div>
        {/* Buttons */}
        <div className="flex flex-col xl:flex-row gap-3 xl:gap-8">

          <BorderButton text="Book Discovery Call"/>

          <FilledButton text="Download One-Pager"/>

        </div>
      </div>

    </div>
  );
};

export default Form;
