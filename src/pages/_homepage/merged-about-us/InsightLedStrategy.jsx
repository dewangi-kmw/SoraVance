import InsightCard from '@/components/cards/InsightCard'
import React from 'react'

const InsightLedStrategy = () => {
  return (
    <div className="h-full bg-[url('/assets/bg-gradient.png')] bg-cover bg-center bg-fixed text-white content-container">

      <div className='flex flex-col gap-10 xl:w-8/12 mt-5 xl:mt-10 items-center xl:items-start mx-auto'>
    
            {/* Heading */}
    
            <div className='text-2xl xl:text-5xl leading-8 xl:leading-14'>
            Insight-Led Strategy. 
            <br/>Impact-Driven People.
    
            </div>

            {/* Cards */}
          <InsightCard/>
    
            
        </div>
    </div>
  )
}

export default InsightLedStrategy