import Image from 'next/image'
import React from 'react'
import FilledButton from '../buttons/FilledButton'
import AnimatedText from '../AnimatedText'

const CaseStudyCard = () => {
  return (
    <div className='border-2 border-white rounded-2xl lg:rounded-4xl p-3'>

        <div className='flex flex-col lg:flex-row gap-3'>

            <div className='flex flex-col justify-around gap-5 lg:w-3/5 p-3'>
            {/* Heading */}
                <div className='text-lg lg:text-3xl font-medium xl:w-5/6'>
                From Uncertainty to Alignment: A Japan–India Life Sciences Success
                </div>

                {/* Text - 1 */}
                      <AnimatedText>

                <div className='italic text-sm xl:text-xl'>
                A global pharmaceutical firm sought to enter India but lacked local insight and leadership clarity.
                </div>
                      </AnimatedText>
                {/* Text - 2 */}
                      <AnimatedText>
                        
                <div className='italic text-sm xl:text-xl'>
                SoraVance mapped the market, designed a lean India org model, validated strategic assumptions through candidate discussions, and onboarded a Head of India who built a ₹150 crore business unit within 18 months.
                </div>
                      </AnimatedText>

                <div className='hidden lg:flex'>
                    <FilledButton text={"More Client Stories Coming Soon"}/>
                </div>

            </div>

            <div className='lg:w-2/5'>
            <img src={"/assets/case-study-1.png"} alt="case-study" className='w-full h-full rounded-4xl object-center'/>
        </div>

        <div className='lg:hidden mx-auto'>
                    <FilledButton text={"More Client Stories Coming Soon"}/>
                </div>

        </div>

       

    </div>
  )
}

export default CaseStudyCard