import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'


const Input = () => {
   const [pokemonname, setpokemonname] = useState("")
   const navigate = useNavigate()
         function getname(ele){
            setpokemonname(ele.target.value)
        }
        
    
   
   function handleSearch(){
    console.log(pokemonname)
    navigate(`/pokemondetails/${pokemonname}`)
     }

  return (
    <div>
        <div className=' m-10  -300 h-fit flex items-center justify-center'>
            <form action="">
            <input className='border-2 border-white
             text-1xl p-4 rounded-xs w-fit mr-12 *
             text-white font-sans font-bold' type="text" name="" id="" onChange={getname} value={pokemonname} />
            
            <button className='
            font-sans font-bold bg-blue-400
            p-4 text-white rounded-xl hover:bg-blue-600
            ' onClick={handleSearch}>Search</button>
            </form>
        
            
        </div>
        
    </div>
  )
}

export default Input
