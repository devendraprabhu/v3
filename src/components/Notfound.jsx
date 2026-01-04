import React from 'react'
import { Link } from 'react-router-dom'

const PageNotFound = () => {
    return (
        <div id="wrapper">
            <div className='flex justify-center mt-4 mb-0'>
            <Link className='bg-white p-3 rounded-2xl hover:bg-gray-50 text-black font-bold' to='/'>
            Go Back
            </Link>
            </div>
            <div className='flex justify-center flex-col items-center text-white'>
            <img  className="h-130" src="https://i.imgur.com/qIufhof.png" />
            <h1>404 Page Not Found</h1>
            
            </div>

        </div >
    )
}

export default PageNotFound