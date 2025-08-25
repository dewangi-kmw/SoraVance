import StrategicCard from '@/components/cards/StrategicCard'
import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const StrategyCards = () => {
  return (
     <>
      {/* Carousel */}

        {/* NEWWWW */}

        <Swiper
          modules={[Autoplay]}
          slidesPerView={4} // nice balance: 4 visible cards
          spaceBetween={30} // spacing between them
          loop={true}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          onSwiper={(swiper) => {
            swiper.el.addEventListener("mouseenter", () =>
              swiper.autoplay.stop()
            );
            swiper.el.addEventListener("mouseleave", () =>
              swiper.autoplay.start()
            );
          }}
          className="w-full bg-transparent"
        >
          <SwiperSlide>
            <StrategicCard
              image={"/assets/strategy-1.png"}
              icon={"/assets/icon.png"}
              title={"Strategy Clarity"}
              subtitle={"Understand goals, market, leadership gaps"}
            />
          </SwiperSlide>
          <SwiperSlide>
            <StrategicCard
              image={"/assets/strategy-2.png"}
              icon={"/assets/icon2.png"}
              title={"Capability Mapping"}
              subtitle={"Align skills & gaps with execution needs"}
            />
          </SwiperSlide>
          <SwiperSlide>
            <StrategicCard
              image={"/assets/strategy-3.png"}
              icon={"/assets/icon3.png"}
              title={"People Validation"}
              subtitle={"Validate leadership alignment & execution ability"}
            />
          </SwiperSlide>
          <SwiperSlide>
            <StrategicCard
              image={"/assets/strategy-4.png"}
              icon={"/assets/icon4.png"}
              title={"Strategic Hiring"}
              subtitle={"Hire leaders with execution-first alignment"}
            />
          </SwiperSlide>
          <SwiperSlide>
            <StrategicCard
              image={"/assets/strategy-1.png"}
              icon={"/assets/icon2.png"}
              title={"Post-Hire Partnership"}
              subtitle={"Ensure long-term execution success"}
            />
          </SwiperSlide>
        </Swiper>
        </>
   
  )
}

export default StrategyCards