import AnimatedText from '@/components/AnimatedText'
import Image from 'next/image'
import React from 'react'

const RootedInJapan = () => {
  return (
    <div className="h-full bg-[url('/assets/bg-gradient.png')] bg-cover bg-center bg-fixed text-white content-container">

        {/* Heading */}

        <div className='xl:w-8/12 flex flex-col items-center justify-center mx-auto xl:items-start gap-10 w-full'>

          <div className='text-2xl xl:text-5xl'>
          Rooted in Japan. <br/> Built for the World.

          </div>

          <div>
              <img className='rounded-2xl xl:rounded-4xl h-full w-full' src="/assets/japan.png"/>
          </div>
          <AnimatedText>
          <div className='text-md text-center xl:text-start xl:text-2xl'>
          SoraVance was born out of deep experience in the India–Japan business corridor. We apply the Japanese philosophy of trust, precision, and long-term value to solve modern business problems. Our consultants are trained in Japanese work principles, enabling us to blend legacy wisdom with modern execution.
          </div>

          </AnimatedText>
        </div>


    </div>
  )
}

export default RootedInJapan