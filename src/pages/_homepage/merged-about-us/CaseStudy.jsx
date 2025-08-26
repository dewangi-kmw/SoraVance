import CaseStudyCard from '@/components/cards/CaseStudyCard'
import React from 'react'

const CaseStudy = () => {
  return (
    <div className="h-full bg-[url('/assets/bg-gradient.png')] bg-cover bg-center bg-fixed text-white content-container py-10">

      <div className='flex flex-col items-center lg:items-start gap-5 lg:gap-10 lg:w-8/12 mt-5 lg:mt-10 mx-auto'>
    
      {/* Heading */}

      <div className='text-2xl lg:text-5xl leading-8 lg:leading-14'>
      Case study
  

      </div>

      {/* Cards */}
  <CaseStudyCard/>

    
  </div>
    </div>
  )
}

export default CaseStudy