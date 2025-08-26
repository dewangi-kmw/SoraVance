import React, { forwardRef } from 'react'
import Header from '../../components/Header'
import BorderButton from '../../components/buttons/BorderButton'
import FilledButton from '../../components/buttons/FilledButton'
import Image from 'next/image'
import AnimatedText from '@/components/AnimatedText'
import { motion } from "framer-motion";

const HeroSection = forwardRef((props, ref) => {
  return (
<div className="h-full relative flex flex-col gap-5 items-center w-full text-white overflow-hidden">

      {/*  Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover -z-10"
        src="/assets/Animation.mp4"
        autoPlay
        muted
        loop
        playsInline
      />


        <Header/>

       
        <section className='flex flex-col gap-10 text-center lg:text-start lg:flex-row lg:items-center w-full content-container py-5 xl:py-20'>

            <div className='flex flex-col gap-5 lg:w-1/2'>
                <div className='text-2xl lg:text-5xl xl:w-3/4 leading-8 lg:leading-14'>
                Designing the Future of Strategy Through People
                </div>

                <AnimatedText>

                  <div className='text-lg lg:text-2xl italic font-medium'>

                  Where leadership insight, talent intelligence, and business goals converge.

                  </div>
                </AnimatedText>

                <AnimatedText>

                <div className='text-md lg:text-lg mt-5'>
                SoraVance is your trusted strategy partner for high-stakes market entry and business expansion —through market insight, milestone-aligned hiring, and culturally intelligent execution.

                </div>
                </AnimatedText>

                <div className='flex flex-col lg:flex-row gap-5 mt-5'>

                    <BorderButton text="Explore Our Approach"/>
                    <FilledButton text="Talk to a Strategist"/>

                </div>

            </div>

            <div className='lg:w-1/2 flex justify-center'>
            <div ref={ref}>
            <Image src="/assets/hero-section-rings.png" alt="hero-section-rings" height={500} width={500}/>
            </div>

            </div>

        </section>

             
    


    </div>
  )
})

export default HeroSection