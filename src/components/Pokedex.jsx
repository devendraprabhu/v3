import axios from 'axios'
import React, { useEffect } from 'react'
import { useState } from 'react'
import { RotatingLines } from 'react-loader-spinner'


const Pokedex = () => {
    const [pokeomon, setpokeomon] = useState([])
    const getdata= async()=>{
        const response= await axios.get('https://pokeapi.co/api/v2/pokemon?limit=50&offset=0')
        setpokeomon(response.data.results)
        console.log(response.data)

    }
    useEffect(()=>{
        getdata()
    },[])
    let pokemon= <div> <RotatingLines strokeColor="white"
      strokeWidth="5"
      animationDuration="0.75"
      width="96"
      visible={true}/> <h3 className='text-center text-2xl'>Loading</h3> </div>
      if(pokeomon.length>0){
        pokemon=pokeomon.map((elm,idx)=>{
            return(
                
                <div className='bg-white h-fit font-black font-sans p-7 text-center text-2xl rounded-2xl hover:bg-gray-50 flex felx-col items-center justify-center capitalize' key={idx}>
                    <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${idx + 1}.png`} alt="" />
                    <h1 className=''>{elm.name}</h1>
                    
                </div>
            )
        })
      }
    
  return (
    <div className='flex flex-wrap gap-4 justify-center font-sans font-bold text-black p-10 m-2'>
        {pokemon}
       
    </div>
  )
}

export default Pokedex
