import React from 'react'
import Container from './Container'
import { FaLinkedinIn } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from 'react-icons/fa6';




const Footer = () => {
  return (
    <div>
      <Container>
        <div className='border-l-2 border-r-2 border-amber-600 min-h-screen px-[63px] py-[63px]'>
              <div className='flex justify-between'>
                <div className=''>
                    <h2 className='text-white text-[22px] font-semibold'>Cyber.AI - Cyber Punk Website</h2>
                    <p className='text-white pt-6'>Explore the high-tech, low-life world where the lines <span className='block'> between humanity</span> </p>
                </div>
                <div>
                    <h2 className='text-[18px] font-medium text-white'>Information</h2>
                    <p className='text-white pt-5'>Press Centre</p>
                    <p className='text-white'>Our Blog</p>
                    <p className='text-white'>Term and Condition</p>
                </div>
                  <div>
                    <h2 className='text-[18px] font-medium text-white'>Menu</h2>
                    <p className='text-white pt-5'>About</p>
                    <p className='text-white'>Services</p>
                    <p className='text-white'>Blog</p>
                </div>
                  <div>
                    <h2 className='text-[18px] font-medium text-white'>Contact</h2>
                    <p className='text-white pt-5'>Phone : +123 456 789</p>
                    <p className='text-white'>Email   : @example.com</p>
                    <p className='text-white'>Address Line 01</p>
                </div>
              </div>

              <div className='flex gap-40 mt-20'>
               <div>
                <p className='text-white'>Cyber.AI - Cyber Punk 2024. All rights reserved.</p>
               </div>
               <div className='flex gap-5 text-white'>
                <p>Terms</p>
                <p>Privacy</p>
                <p>Cookies</p>
               </div>
               <div className='text-white flex gap-5'>
                <FaLinkedinIn />
                <FaFacebookF />
                <FaTwitter />
               </div>
           </div>
        </div>
      </Container>
    </div>
  )
}

export default Footer
