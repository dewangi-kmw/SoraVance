// import AnimatedText from '@/components/AnimatedText'
// import React from 'react'

// const FastFacts = () => {
//   return (
//     <div className="grid grid-cols-2 xl:grid-cols-5 gap-10 w-full h-full bg-[url('/assets/bg-gradient.png')] bg-cover bg-center bg-fixed text-white content-container">
        

//         <div className='flex flex-col text-center items-center'>

//             <div className='font-extrabold text-5xl'>
//                 100+
//             </div>

//                   <AnimatedText>

//             <div className='text-sm xl:text-xl xl:w-3/4'>
//             High-impact <br/> leadership roles

//             </div>
//                   </AnimatedText>

//         </div>
//         <div className='flex flex-col text-center items-center'>

//             <div className='font-extrabold text-5xl'>
//                 10+
//             </div>

//                   <AnimatedText>

//             <div className='text-sm xl:text-xl xl:w-3/4'>
//             global corridor <br/> maps delivered
//             </div>
//                   </AnimatedText>

//         </div>
//         <div className='flex flex-col text-center items-center'>

//             <div className='font-extrabold text-5xl'>
//                 90%
//             </div>

//                   <AnimatedText>

//             <div className='text-sm xl:text-xl'>
//             first-year <br/> retention rate
//             </div>
//                   </AnimatedText>

//         </div>
//         <div className='flex flex-col text-center items-center'>

//             <div className='font-extrabold text-5xl'>
//                 25+
//             </div>

//                   <AnimatedText>

//             <div className='text-sm xl:text-xl'>
//             market-entry <br/> strategies executed

//             </div>
//                   </AnimatedText>

//         </div>
//         <div className='flex flex-col text-center items-center'>

//             <div className='font-extrabold text-5xl'>
//                 14 yrs
//             </div>

//                   <AnimatedText>

//             <div className='xl:hidden text-sm'>
//             of Japan–India corridor experience

//             </div>
//             <div className='hidden xl:flex text-xl w-3/4'>
//             of Japan–India <br/> corridor experience

//             </div>
//                   </AnimatedText>

//         </div>



//     </div>
//   )
// }

// export default FastFacts

import AnimatedText from '@/components/AnimatedText'
import CountUpNumber from '@/components/CountUpNumber'
import React from 'react'

const FastFacts = () => {
  return (
    <div className="h-full bg-[url('/assets/bg-gradient.png')] bg-cover bg-center bg-fixed text-white content-container py-10">

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-10 w-full h-full">
          
          <div className='flex flex-col text-center items-center'>
              <div className='font-extrabold text-5xl'>
                  <CountUpNumber end={100} suffix="+" />
              </div>
              <AnimatedText>
                <div className='text-sm lg:text-xl'>
                  High-impact <br/> leadership roles
                </div>
              </AnimatedText>
          </div>

          <div className='flex flex-col text-center items-center'>
              <div className='font-extrabold text-5xl'>
                  <CountUpNumber end={10} suffix="+" />
              </div>
              <AnimatedText>
                <div className='text-sm lg:text-xl'>
                  global corridor <br/> maps delivered
                </div>
              </AnimatedText>
          </div>

          <div className='flex flex-col text-center items-center'>
              <div className='font-extrabold text-5xl'>
                  <CountUpNumber end={90} suffix="%" />
              </div>
              <AnimatedText>
                <div className='text-sm lg:text-xl'>
                  first-year <br/> retention rate
                </div>
              </AnimatedText>
          </div>

          <div className='flex flex-col text-center items-center'>
              <div className='font-extrabold text-5xl'>
                  <CountUpNumber end={25} suffix="+" />
              </div>
              <AnimatedText>
                <div className='text-sm lg:text-xl'>
                  market-entry <br/> strategies executed
                </div>
              </AnimatedText>
          </div>

          <div className='flex flex-col text-center items-center'>
              <div className='font-extrabold text-5xl'>
                  <CountUpNumber end={14} suffix=" yrs" />
              </div>
              <AnimatedText>
                <div className='lg:hidden text-sm'>
                  of Japan–India corridor experience
                </div>
                <div className='hidden lg:flex text-xl'>
                  of Japan–India <br/> corridor experience
                </div>
              </AnimatedText>
          </div>

      </div>
    </div>

  )
}

export default FastFacts
