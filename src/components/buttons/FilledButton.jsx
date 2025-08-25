import React from 'react'

const FilledButton = (props) => {
  return (
    <button className='rounded-full bg-white text-black px-8 py-3 font-medium cursor-pointer hover:shadow-lg hover:shadow-stone-700' onClick={()=>props?.handler?.()}>

        {props?.text}    

</button>
  )
}

export default FilledButton