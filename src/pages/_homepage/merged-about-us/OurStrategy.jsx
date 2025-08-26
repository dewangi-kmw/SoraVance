import StrategicCard from "@/components/cards/StrategicCard";
import React from "react";

const OurStrategy = () => {
  return (
    <div className="flex flex-col gap-10 h-full bg-[url('/assets/bg-gradient.png')] bg-cover bg-center bg-fixed text-white content-container py-10">

      <div className="flex flex-col items-center lg:items-start gap-10 w-8/12 mx-auto">
        {/* Heading */}

        <div className="text-2xl lg:text-5xl leading:8 lg:leading-14">
          Our Strategic
          <br /> Execution Model
        </div>
      </div>

        {/* Cards */}
        <div className="w-full flex overflow-x-scroll hide-scrollbar gap-8 mx-auto">
          <StrategicCard
            image={"/assets/strategy-1.png"}
            icon={"/assets/icon.png"}
            title={"Strategy Clarity"}
            subtitle={"Understand goals, market, leadership gaps"}
          />
          <StrategicCard
            image={"/assets/strategy-2.png"}
            icon={"/assets/icon2.png"}
            title={"Capability Mapping"}
          />
          <StrategicCard
            image={"/assets/strategy-3.png"}
            icon={"/assets/icon3.png"}
            title={"People Validation"}
          />
          <StrategicCard
            image={"/assets/strategy-4.png"}
            icon={"/assets/icon4.png"}
            title={"Strategic Hiring"}
          />
          <StrategicCard
            image={"/assets/strategy-1.png"}
            icon={"/assets/icon2.png"}
            title={"Post-Hire Partnership"}
          />
        </div>
    </div>
  );
};

export default OurStrategy;
