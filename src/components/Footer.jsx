import React from "react";
import AnimatedText from "./AnimatedText";

const Footer = () => {
  return (
<div className="h-full bg-[url('/assets/bg-gradient.png')] bg-cover bg-center bg-fixed text-white content-container">

    <div className="xl:w-8/12 mx-auto">
      <div className="flex flex-col gap-2 text-center xl:text-start">
        <div className="flex flex-col xl:flex-row gap-5 xl:gap-10 border-b-2 border-white pb-12">
          <div className="flex flex-col gap-3 xl:gap-8 xl:w-1/2">
            <div className="text-xl font-bold">About SoraVance</div>

                  <AnimatedText>

            <div className="xl:w-2/3">
              SoraVance is your trusted strategy partner for high-stakes market
              entry and business expansion -through market insight,
              milestone-aligned hiring, and culturally intelligent execution.
            </div>
                  </AnimatedText>
          </div>

          <div className="flex flex-col xl:flex-row gap-8 xl:gap-10 xl:w-1/2 items-start">
            <div className="flex flex-col gap-3 xl:w-1/2">
              <div className="text-xl font-bold">Quick Links</div>

                    <AnimatedText>

              <div className="flex flex-col gap-2.5">
                <div>About</div>
                <div>Services</div>
                <div>Corridor Strategy</div>
                <div>Insights</div>
                <div>Careers</div>
              </div>
                    </AnimatedText>
            </div>
            <div className="flex flex-col gap-3 xl:w-1/2">
              <div className="text-xl font-bold">Legal</div>
                    <AnimatedText>

              <div className="flex flex-col gap-2.5">
                <div>Privacy</div>
                <div>Terms</div>
                <div>
                  Language Toggle <br />
                  (EN/JP coming soon)
                </div>
              </div>
                    </AnimatedText>
            </div>
          </div>
        </div>

        {/* Rights Reserved, LinkedIn Link */}
        <div className="flex justify-between">
          <div className="">© 2025 SoraVance LLP. All Rights Reserved</div>

          <div>
            <img src="/assets/linkedin.png" className="w-8 h-8" />
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Footer;
