import Image from 'next/image'
import React from 'react'

const InsightCard = () => {
  return (
    <div className='border-2 border-white rounded-4xl px-5 pt-5 w-full'>

        <div className='flex flex-col xl:flex-row gap-3'>

            <div className='flex flex-col text-center xl:text-start gap-10 xl:gap-20 xl:w-1/2'>

            <div className='text-xl xl:text-4xl font-medium xl:w-5/6'>
            Business Advisory & Market Strategy
            </div>

            <div className='flex flex-col gap-5'>

                <Image src="/assets/insight-icon-1.png" className='mx-auto xl:mx-0'  alt="insight-icon" height={100} width={100}/>

                <div className='py-5'>
                    <ul className='list-none italic text-md xl:text-xl'>

                <li>Global Expansion Advisory</li>
                <li>Candidate-led market validation</li>
                <li>Talent Due Diligence</li>


                </ul>



                </div>

            </div>

            </div>

            <div className='hidden xl:flex items-end w-1/2'>
            <img src={"/assets/people-new.png"} alt="people" className='w-full max-h-[28rem]'/>
        </div>

        </div>

       

    </div>
  )
}

export default InsightCard