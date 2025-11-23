import React from 'react'
import Container from './Container'
import { FaArrowRight } from "react-icons/fa6";
import { BiSolidRectangle } from "react-icons/bi";

const Dive = () => {
  return (
    <div>
      <Container>
        <div className='border-l-2 border-r-2 border-amber-600 min-h-screen  '>
           <div className='dive'>
       <div className=' pt-42.5 flex gap-5 px-21'>
          <div className='w-[60%]'>
            <h1 className='font-bold text-white text-[60px] leading-19 w-[668px] '>
                Greetings! Dive into the Cybernetic <span className='block'>Universe</span>
            </h1>
            <p className='font-medium text-lg leading-8 mt-20 text-white'>
                Our website is your gateway to a universe of neon lights, gritty streets, and cybernetic enhancements. Explore the high-tech, low-life world where the lines between humanity and machinery blur.
            </p>
        </div>
        <div className='w-[40%] '>
          <div className='w-[431px] h-[465px] border-2 border-[#F0B71F] rounded-[20px] py-[58px] px-[62px] flex flex-col gap-6.5 items-start justify-between backdrop-blur-xl text-white'>
            <div className='flex items-start '>
              <div className='flex gap-8 items-start'>
                <BiSolidRectangle className='text-[#F0B71F] text-2xl'/>
                <h2 className='font-semibold text-2xl leading-7'>Join The Revolution</h2>
              </div>
              <FaArrowRight className='text-[34px] cursor-pointer'/>
            </div>


            <div className='flex gap-14.5 items-start '>
              <div className='flex gap-4.5 items-start'>
                <BiSolidRectangle className='text-[#E03609] text-2xl'/>
                <h2 className='font-semibold text-2xl leading-7'>Art And Design</h2>
              </div>
              <FaArrowRight className='text-[34px] cursor-pointer'/>
            </div>


            <div className='flex gap-14.5 items-start '>
              <div className='flex gap-4.5 items-start'>
                <BiSolidRectangle className='text-[#F0B71F] text-2xl'/>
                <h2 className='font-semibold text-2xl leading-7'>Tech And Gear</h2>
              </div>
              <FaArrowRight className='text-[34px] cursor-pointer'/>
            </div>


            <div className='flex gap-14 items-start '>
              <div className='flex gap-2 items-start'>
                <BiSolidRectangle className='text-[#E03609] text-2xl'/>
                <h2 className='font-semibold text-2xl leading-7'>Stories And Lore</h2>
              </div>
              <FaArrowRight className='text-[34px] cursor-pointer'/>
            </div>

          </div>
       </div>
        </div>
           </div>
        </div>
      </Container>
      <div className='  border  border-amber-600  '></div>
    </div>
  )
}

export default Dive
