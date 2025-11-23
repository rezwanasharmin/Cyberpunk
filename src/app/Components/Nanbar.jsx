import React from 'react'
import Container from './Container'
import Btn from './Btn'
import Image from 'next/image'



const Nanbar = () => {
  return (
    <div className=' relative'>
      <Container className="border-l-2 border-r-2 border-amber-600">
        <div className='px-7 py-10 flex justify-between items-center mx-auto '>
          <div>
            <Image
              src="/shadepro.png"
              alt="Logo"
              width={107}
              height={29}
              priority // optional
            />
          </div>
          <div className='text-white flex gap-5'>
            <ul>Home</ul>
            <ul>Page</ul>
            <ul>Support</ul>
            <ul>Contact</ul>
          </div>

          <div>
            <Btn btn="Get started free" />
          </div>
        </div>
        <div >
             <Image className='absolute right-39 -bottom-5'
              src="/Union.png"
              alt="Logo"
              width={40}
              height={29}
              priority // optional
            />
        </div>
         <div >
             <Image className='absolute left-39 -bottom-5'
              src="/unionone.png"
              alt="Logo"
              width={40}
              height={29}
              priority // optional
            />
        </div>
      </Container>
      <div className='bg-linear-to-r from-[#E03609] to-[#F0B71F] h-px'></div>
    </div>
  )
}

export default Nanbar
