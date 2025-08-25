import AnimatedText from '@/components/AnimatedText'
import Image from 'next/image'
import React from 'react'

const FoundingPhilosophy = () => {
  return (
    <div className="h-full w-full bg-[url('/assets/bg-gradient.png')] bg-cover bg-center bg-fixed text-white content-container">

    <section className='flex flex-col gap-10 text-center xl:text-start xl:flex-row xl:gap-5 w-full py-10'>

<div className='xl:w-1/2 flex justify-center items-center'>

<Image src="/assets/logo-icon.png" alt="hero-section-rings" height={450} width={450}/>

</div>

    <div className='flex flex-col gap-8 xl:w-1/2'>

        <div className='text-2xl shrink-0 xl:shrink xl:text-5xl leading-10 xl:leading-14'>
        Founding Philosophy
        </div>

        <div className='text-lg xl:text-3xl italic font-medium'>

        The SoraVance FLIP

        </div>

        <AnimatedText>

        <div className='text-md xl:text-2xl'>
        At SoraVance, we are a high-value professional services firm rooted in the belief that strategy is not just important — it’s personal. And, the success of any strategy lies in the people who bring it to life. Too often, hiring is treated as a downstream activity. We flip that view — by helping clients align strategy and talent early. 

        </div>
        </AnimatedText>

        <AnimatedText>

        <div className='text-md xl:text-2xl'>
        We are your critical partner when the market is complex, stakes are high, and you need the right person to make it work.

        </div>
        </AnimatedText>
        


    </div>

</section>
    </div>
  )
}

export default FoundingPhilosophy