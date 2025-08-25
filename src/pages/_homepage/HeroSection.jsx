import React from 'react'
import Header from '../../components/Header'
import BorderButton from '../../components/buttons/BorderButton'
import FilledButton from '../../components/buttons/FilledButton'
import Image from 'next/image'
import AnimatedText from '@/components/AnimatedText'

const HeroSection = () => {
  return (
    <div className="flex flex-col gap-10 items-center h-full w-full bg-[url('/assets/bg-gradient.png')] bg-cover bg-center h-screen bg-fixed text-white ">

        <Header/>

       
        <section className='flex flex-col gap-10 text-center xl:text-start xl:gap-0 xl:flex-row w-full content-container'>

            <div className='flex flex-col gap-5 xl:w-1/2'>
                <div className='text-2xl xl:text-5xl xl:w-3/4 leading-8 xl:leading-14'>
                Designing the Future of Strategy Through People
                </div>

                <AnimatedText>

                  <div className='text-lg xl:text-2xl italic font-medium'>

                  Where leadership insight, talent intelligence, and business goals converge.

                  </div>
                </AnimatedText>

                <AnimatedText>

                <div className='text-md xl:text-lg mt-5'>
                SoraVance is your trusted strategy partner for high-stakes market entry and business expansion —through market insight, milestone-aligned hiring, and culturally intelligent execution.

                </div>
                </AnimatedText>

                <div className='flex flex-col xl:flex-row gap-5 mt-5'>

                    <BorderButton text="Explore Our Approach"/>
                    <FilledButton text="Talk to a Strategist"/>

                </div>

            </div>

            <div className='xl:w-1/2 flex justify-center'>

            <Image src="/assets/hero-section-rings.png" alt="hero-section-rings" height={500} width={500}/>

            </div>

        </section>

             
    


    </div>
  )
}

export default HeroSection