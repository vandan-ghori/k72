import React from 'react'
import {Link} from 'react-router-dom'

const BottomText = () => {
  return (
    <div className='font-[font2]  flex items-center justify-center pb-2.5 gap-2'>
        <Link className='hover:border-[#D0FD50] hover:text-[#D3FD50] text-[5.5vw] border-3 border-white leading-[5vw] pt-4 rounded-full px-10 uppercase ' to='/project'>Projects</Link>
        <Link className='hover:border-[#D0FD50] hover:text-[#D3FD50] text-[5.5vw] border-3 border-white leading-[5vw] pt-4 rounded-full px-10 uppercase' to='/agence'>Agence</Link>
    </div>
  )
}

export default BottomText