import React from 'react'
import FastFacts from './FastFacts'
import RootedInJapan from './RootedInJapan'
import Mission from './Mission'
import OurStrategy from './OurStrategy'
import InsightLedStrategy from './InsightLedStrategy'
import StrategyCards from './StrategyCards'
import CaseStudy from './CaseStudy'
import Form from './Form'
import Footer from '@/components/Footer'

const MergedAboutUs = () => {
  return (
    <div className="flex flex-col items-center gap-10 xl:gap-20 h-full w-full bg-[url('/assets/bg-gradient.png')] bg-repeat-y  bg-[length:100%_auto] bg-[url('/assets/bg-gradient.png')] bg-center h-screen bg-fixed text-white content-container">

        <FastFacts/>
        <RootedInJapan/>
        <Mission/>
        <OurStrategy/>
        <StrategyCards/>
        <InsightLedStrategy/>
        <CaseStudy/>
        <Form/>
        <Footer/>

    </div>
  )
}

export default MergedAboutUs