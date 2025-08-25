import CaseStudyCard from '@/components/cards/CaseStudyCard'
import React from 'react'

const CaseStudy = () => {
  return (
    <div className="h-screen bg-[url('/assets/bg-gradient.png')] bg-cover bg-center bg-fixed text-white content-container">

      <div className='flex flex-col items-center xl:items-start gap-5 xl:gap-10 xl:w-8/12 mt-5 xl:mt-10 mx-auto'>
    
      {/* Heading */}

      <div className='text-2xl xl:text-5xl leading-8 xl:leading-14'>
      Case study
  

      </div>

      {/* Cards */}
  <CaseStudyCard/>

    
  </div>
    </div>
  )
}

export default CaseStudy