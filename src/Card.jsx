import React from 'react'
import { FaYoutube } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { AiFillTikTok } from "react-icons/ai";
import { FaFacebookSquare } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import { IoIosHeartDislike } from "react-icons/io";
import { FaShare } from "react-icons/fa";



const Card = () => {
  return (
    <div className='bg-yellow-400 w-80 h-90 rounded-xl overflow-hidden '>
        <div className='bg-amber-700 w-full h-30 relative'>
<img className='absolute h-30 aspect-square object-cover rounded-full translate-x-25 mt-6 border-5 border-amber-700 p-1 bg-amber-100' src="https://plus.unsplash.com/premium_photo-1740097670001-28363fa53ee3?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />

        </div>
        {/* 2nd part */}

        <div className='flex flex-col items-center pt-7 font-bold'>
            <h1 className='text-2xl'>Rehan baig</h1>
            <p>Full Stack developer</p>
             <div className='flex flex-row gap-4 mt-3 text-3xl'>
            <FaYoutube  className='text-amber-100 bg-red-600 p-1'/>
            <FaInstagramSquare className='bg-green-600 text-white-500 p-1' />
            <AiFillTikTok className='bg-yellow-100' />
            <FaFacebookSquare className='bg-amber-100 text-blue-600' />
        </div>
           <div className='mt-3 flex  gap-5 '>
            <button className='bg-blue-700 rounded-full text-white px-4 py-2 '>Visit Now</button>
            <button className='bg-blue-700 rounded-full text-white px-4 py-2' >Join</button>
           </div>


           <div className='flex flex-row gap-2 mt-2'>
                  <div className='flex items-center text-md'>
                    <CiHeart className='text-red-800 bg-red-400' />
                    <span>60.9M</span>
                  </div>
                  <div className='flex items-center text-md'>
                    <IoIosHeartDislike />
                    <span>900</span>
                  </div>
                  <div className='flex items-center text-md'>
                    <FaShare />
                    <span>9.9M</span>
                  </div>
           </div>
        </div>
        
    </div>
  )
}

export default Card