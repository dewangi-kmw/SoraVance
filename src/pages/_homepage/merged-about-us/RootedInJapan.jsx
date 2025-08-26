import AnimatedText from '@/components/AnimatedText'
import Image from 'next/image'
import React from 'react'

const RootedInJapan = () => {
  return (
    <div className="h-full bg-[url('/assets/bg-gradient.png')] bg-cover bg-center bg-fixed text-white content-container py-10">

        {/* Heading */}

        <div className='lg:w-8/12 flex flex-col items-center justify-center mx-auto lg:items-start gap-10 w-full'>

          <div className='text-2xl lg:text-5xl'>
          Rooted in Japan. <br/> Built for the World.

          </div>

          <div>
              <img className='rounded-2xl lg:rounded-4xl h-full w-full' src="/assets/japan.png"/>
          </div>
          <AnimatedText>
          <div className='text-md text-center lg:text-start lg:text-2xl'>
          SoraVance was born out of deep experience in the India–Japan business corridor. We apply the Japanese philosophy of trust, precision, and long-term value to solve modern business problems. Our consultants are trained in Japanese work principles, enabling us to blend legacy wisdom with modern execution.
          </div>

          </AnimatedText>
        </div>


    </div>
  )
}

export default RootedInJapan