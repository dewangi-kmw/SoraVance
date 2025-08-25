import React from 'react'

const BorderButton = (props) => {
  return (
    <button className='rounded-full border border-white text-white hover:border-[#b65639] hover:text-[#b65639] px-5 py-3 font-medium cursor-pointer' onClick={()=>props?.handler?.()}>

        {props?.text}    

</button>
  )
}

export default BorderButton