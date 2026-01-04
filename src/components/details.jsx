import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import svg from '../assets/react.svg'
import pok from '../assets/9.svg'

const Details = () => {
 
  const [result, setresult] = useState(null)
    const title=useParams()
   console.log(title.id)
   const getdata = async ()=>{
    const response= await axios.get(`https://pokeapi.co/api/v2/pokemon/${title.id}`)
    setresult(response.data)
   }
   useEffect(()=>{
    getdata()
   },[])
  let pokid= <div className='bg-white h-fit flex items-center justify-center w-fit p-10 text-black m-10
  font-sans font-bold text-center flex-col  rounded-2xl'>
   <img src={pok} alt="" className='mb-5' id="react"/>
    <h1>Loading ....</h1>
    
  </div>
  if(result){
       return (
        <div className='flex justify-center w-full '>
         <div className='bg-white h-fit flex flex-col items-center justify-center w-fit text-black m-10 border-white 
        border-2 rounded-2xl p-10 font-sans font-bold text-center'>
              <img src={result.sprites.front_default} alt="" className='mr-2'/>
              <h1 className='mr-9 capitalize text-center text-2xl font-bold '>Name: {result.name}</h1> <br />
              <h2 className='m-1'>Weight : {result.weight}</h2>
              <h2 className='m-3'>Height : {result.height}</h2>
              <h2> Experinece: {result.base_experience}</h2>
              <h2>Moves :{result.moves.length}  </h2>
              <h2 className='capitalize'>Moves :{result.moves[0].move.name}</h2>

              
              </div>
        </div>
      )
    
  }

  return (
    <div className='flex justify-center items-center '>
            
                   {pokid}
          
    </div>
  )
}

export default Details