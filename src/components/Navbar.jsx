import React from 'react'
import svg from '../assets/react.svg'
import pok from '../assets/9.svg'

const Navbar = () => {
  return (
    <div className='bg-white  flex items-center px-4
     justify-center h-fit'>
        <img src={pok} alt="" id="react" className='h-10'/>
        <h1 className='text-black text-3xl font-bold m-5'>
            PokemonDex
        </h1>
        
    </div>
  )
}

export default Navbar