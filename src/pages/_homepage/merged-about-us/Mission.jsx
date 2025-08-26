// import AnimatedText from '@/components/AnimatedText'
// import React from 'react'

// const Mission = () => {
//   return (
//     <div className="h-full bg-[url('/assets/bg-gradient.png')] bg-cover bg-center bg-fixed text-white content-container">

//     <div className='flex flex-col gap-8 xl:w-8/12 items-start mx-auto'>

//         <div className='text-2xl xl:text-5xl pb-5 xl:pb-20 border-b-4 border-white w-full'>
//         Mission, Vision & Values
//         </div>

//         <div className='flex flex-col gap-3 pb-3 xl:pb-10 border-b-4 border-white w-full'>

//             <div className='text-lg xl:text-3xl italic'>
//                 Mission
//             </div>

//                   <AnimatedText>

//             <div className='text-sm xl:text-xl'>
//             To empower global business expansion by aligning leadership with strategy, market insight, and cross-cultural execution.
//             </div>
//                   </AnimatedText>

//         </div>
//         <div className='flex flex-col gap-3 pb-3 xl:pb-10 border-b-4 border-white w-full'>

//             <div className='text-lg xl:text-3xl italic'>
//             Vision 2035
//             </div>

//                   <AnimatedText>

//             <div className='text-sm xl:text-xl'>
//             To become the global standard for strategy-aligned talent execution. We envision a world where hiring isn't reactive, but the starting point of strategy execution. By 2035, SoraVance will shape how companies align people, strategy, and global expansion.
//             </div>
//                   </AnimatedText>

//         </div>

//     </div>
//     </div>
//   )
// }

// export default Mission


import React from "react";
import AccordionItem from "@/components/AccordionItem";

const Mission = () => {
  return (
    <div className="h-full bg-[url('/assets/bg-gradient.png')] bg-cover bg-center bg-fixed text-white content-container py-10">
      <div className="flex flex-col gap-8 lg:w-8/12 items-start mx-auto">
        {/* Section Title */}
        <div className="text-2xl lg:text-5xl pb-5 lg:pb-10 xl:pb-20 border-b-4 border-white w-full">
          Mission, Vision & Values
        </div>

        {/* Accordion Items */}
        <AccordionItem title="Mission" defaultOpen={true}>
          To empower global business expansion by aligning leadership with
          strategy, market insight, and cross-cultural execution.
        </AccordionItem>

        <AccordionItem title="Vision 2035">
          To become the global standard for strategy-aligned talent execution.
          We envision a world where hiring isn't reactive, but the starting point
          of strategy execution. By 2035, SoraVance will shape how companies
          align people, strategy, and global expansion.
        </AccordionItem>

        {/* Example future item */}
        <AccordionItem title="Values">
          Integrity, innovation, and impact guide every partnership we build,
          shaping strategies that last.
        </AccordionItem>
      </div>
    </div>
  );
};

export default Mission;
