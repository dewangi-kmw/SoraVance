import AnimatedText from "@/components/AnimatedText";
import BorderButton from "@/components/buttons/BorderButton";
import FilledButton from "@/components/buttons/FilledButton";
import React from "react";

const Form = () => {
  return (

    <div className="h-full bg-[url('/assets/bg-gradient.png')] bg-cover bg-center bg-fixed text-white content-container py-10">
      <div className="flex flex-col gap-12 text-start lg:w-8/12 mx-auto">

          <div className="flex flex-col gap-5">

          {/* Headline */}
        <div className="text-2xl lg:text-5xl leading-8 lg:leading-14">
          When the Stakes Are Real,
          <br />
          We’re the Right Partner.
        </div>

        {/* Subheadline */}
              <AnimatedText>

        <div className="text-md lg:text-xl">
        Schedule a call or initiate a Strategy Sprint — let’s map your next frontier.

        </div>
              </AnimatedText>
          </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">

          <div className="border-b lg:border-b-2 border-stone-500 p-2 w-full">

              <input className="text-white placeholder:text-stone-500 text-sm lg:text-xl placeholder:text-sm lg:placeholder:text-xl outline-none" placeholder="Your name*"/> 

          </div>
          <div className="border-b lg:border-b-2 border-stone-500 p-2 w-full">

              <input className="text-white placeholder:text-stone-500 text-sm lg:text-xl placeholder:text-sm lg:placeholder:text-xl outline-none" placeholder="Email Address*"/> 

          </div>
          <div className="border-b lg:border-b-2 border-stone-500 p-2 w-full">

              <input className="text-white placeholder:text-stone-500 text-sm lg:text-xl placeholder:text-sm lg:placeholder:text-xl outline-none" placeholder="Mobile Number*"/> 

          </div>
          <div className="border-b lg:border-b-2 border-stone-500 p-2 w-full">

              <input className="text-white placeholder:text-stone-500 text-sm lg:text-xl placeholder:text-sm lg:placeholder:text-xl outline-none" placeholder="Location"/> 

          </div>
          <div className="border-b lg:border-b-2 border-stone-500 pb-10 lg:pb-30 lg:col-span-2 w-full">

              <input className="text-white placeholder:text-stone-500 text-sm lg:text-xl placeholder:text-sm lg:placeholder:text-xl outline-none" placeholder="Type your message"/> 

          </div>

        </div>
        {/* Buttons */}
        <div className="flex flex-col lg:flex-row gap-3 lg:gap-8">

          <BorderButton text="Book Discovery Call"/>

          <FilledButton text="Download One-Pager"/>

        </div>
      </div>

    </div>
  );
};

export default Form;
