import React from 'react'
import Button from './RegisterBtn'

const Nav = () => {
  return (
    <div className='flex justify-between'>
      <div ><img src="/src/assets/sait.png" className="h-20 ml-7 my-auto" alt="LOGO" /></div>
      <div className='mr-9 flex justify-center items-center space-x-7'>
        <a className="hover:underline underline-offset-8 text-lg" href="#">About&nbsp;Us</a>
        <a className="hover:underline underline-offset-8 text-lg" href="#">Events</a>
        <a className="hover:underline underline-offset-8 text-lg" href="#">Sponsors</a>
        <Button/>
      </div>
    </div>
  )
}

export default Nav
