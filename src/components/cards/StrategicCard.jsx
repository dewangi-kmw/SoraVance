// import React from "react";
// import AnimatedText from "../AnimatedText";

// const StrategicCard = ({ image, icon, title, subtitle }) => {
//   return (
//     <div className="relative w-64 h-80 rounded-2xl overflow-hidden shadow-lg mx-auto xl:mx-0">
//       {/* Background Image */}
//       <img
//         src={image}
//         alt={title}
//         className="absolute inset-0 w-full h-full object-cover"
//       />

//       {/* Overlay Gradient */}
//       <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent"></div>

//       {/* Content */}
//       <div className="flex flex-col gap-3 absolute bottom-5 left-5 right-5 text-gray-800">
//         {/* Icon */}
//         <div className="">
//         <img
//         src={icon}
//         alt={"icon"}
//         className=" left-5 w-24 h-24"
//       />
//         </div>

//         {/* Title */}
//         <h3 className="text-xl italic">{title}</h3>

//         {/* Subtitle */}

//               <AnimatedText>

//         <p className="text-sm text-gray-600">{subtitle}</p>
//               </AnimatedText>
//       </div>
//     </div>
//   );
// };


import React from "react";

const StrategicCard = ({ image, icon, title, subtitle }) => {
  return (
    <div className="shrink-0 relative w-[22rem] h-[30rem] rounded-2xl overflow-hidden shadow-lg group">
      {/* Background Image */}
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay Gradient - changes opacity on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent transition-all duration-300 group-hover:from-white/90 group-hover:via-white/90 group-hover:to-white/90"></div>

      {/* Content */}
      <div className="flex flex-col gap-3 absolute bottom-5 left-5 right-5 text-gray-800">
        {/* Icon */}
        <div>
          <img
            src={icon}
            alt="icon"
            className="w-24 h-24"
          />
        </div>

        {/* Title */}
        <h3 className="text-2xl italic">{title}</h3>

        {/* Subtitle - hidden by default, fades in on hover */}
        {/* <p className="text-sm text-gray-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          {subtitle}
        </p> */}
        <p className="text-xl text-gray-600 duration-300">
          {subtitle}
        </p>
      </div>
    </div>
  );
};

export default StrategicCard;


// import React, { useState } from "react";
// import Image from "next/image";

// const StrategicCard = ({ image, icon, title, subtitle }) => {
//   const [hovered, setHovered] = useState(false);

//   return (
//     <div
//       className="relative flex flex-col items-center justify-start rounded-2xl shadow-lg cursor-pointer 
//                  transition-all duration-500 ease-in-out 
//                  w-[260px] h-[340px] overflow-hidden group"
//       style={{
//         backgroundImage: `url(${image})`,
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//       }}
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//     >
//       {/* Icon + Title (shift upwards on hover) */}
//       <div
//         className={`flex flex-col items-center justify-center text-center 
//                     transition-transform duration-500 
//                     ${hovered ? "-translate-y-6" : "translate-y-0"}`}
//       >
//         <Image src={icon} alt={title} width={50} height={50} />
//         <h3 className="mt-3 text-lg font-semibold text-white drop-shadow-md">
//           {title}
//         </h3>
//       </div>

//       {/* Subtitle (appears ONLY when hovered) */}
//       {hovered && (
//         <div
//           className="absolute bottom-6 px-4 text-center text-sm text-white opacity-0 
//                      animate-fadeUp"
//         >
//           {subtitle}
//         </div>
//       )}
//     </div>
//   );
// };

// export default StrategicCard;


