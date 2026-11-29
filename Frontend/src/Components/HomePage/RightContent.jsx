import React from 'react'
import logo from '../../assets/logo.webp'
const RightContent = () => {
  return (
    <div>
    <div className='p-10 hidden md:block'>
        <img src={logo} className='h-125' alt="logo" loading='eager' fetchPriority='high' />
    </div>
    </div>
  )
}

export default RightContent