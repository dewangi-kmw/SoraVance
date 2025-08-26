import InsightCard from '@/components/cards/InsightCard'
import React from 'react'

const InsightLedStrategy = () => {
  return (
    <div className="h-full bg-[url('/assets/bg-gradient.png')] bg-cover bg-center bg-fixed text-white content-container py-10">

      <div className='flex flex-col gap-10 lg:w-8/12 mt-5 lg:mt-10 items-center lg:items-start mx-auto'>
    
            {/* Heading */}
    
            <div className='text-2xl lg:text-5xl leading-8 lg:leading-14'>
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