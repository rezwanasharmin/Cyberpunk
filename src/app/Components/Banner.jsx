import React from 'react'
import Container from './Container'
import Image from 'next/image'
import Btn from './Btn'

const Banner = () => {
    return (
        <div>
            <Container className="border-l-2 border-r-2 border-amber-600 min-h-screen px-7 pb-20">
                <div className='relative'><h1 className='text-[170px] font-bold text-white text-center font-orb '>Cyber Punk</h1></div>
                <div className='flex justify-between'>
                    <div className=' mt-54'>
                        <div className='flex gap-5 '>
                            <div className='flex gap-3 items-center'>
                                <div className='w-1 h-1 bg-white rounded-full'></div>
                                <h2 className='text-[24px] font-semibold text-white'>Stories & Lore</h2>
                            </div>
                            <div className='absolute top-152 left-100 z-30 '>
                                <Image
                                    src="/Information.png"
                                    alt="Logo"
                                    width={150}
                                    height={87}
                                    priority // optional
                                /> 
                            </div>
                        </div>
                        <p className='font-medium w-[250px] pt-3 text-white'>Dive into compelling narratives set in a dystopian future.</p>
                    </div>
                    <div>
                        <Image className='absolute top-60 left-100 '
                            src="/Image.png"
                            alt="Logo"
                            width={700}
                            height={750}
                            priority // optional
                        />
                    </div>
                    <div className=' mt-35 z-10 ml-16 '>
                       <h2 className='text-[36px] font-semibold text-white'>Events and <span className='block'>Updates</span> </h2>
                       <p className=' text-[18px] font-medium w-[341px] text-white'>Explore the high-tech, low-life world where the lines between humanity and machinery blur.</p>
                       <div className='mt-2'> <Btn btn="Read More" /></div>
                    </div>
                </div>
                <div className='mt-30 flex justify-between  '>
                    <div className=' flex gap-7 pl-8 pt-8 px-[2px] z-50 w-[450px] h-[250px] border-2  border-amber-600  rounded-[10px] bg-gray-700/50 '>
                         <div>
                              <Image
                                    src="/hero.png"
                                    alt="Logo"
                                    width={250}
                                    height={220}
                                    priority // optional
                                /> 
                         </div>

                         <div>
                            <h1 className=' gradient-text text-[50px] font-semibold '>76,285K+</h1>
                            <h2 className='font-medium text-[20px] text-white'>Experience the Future</h2>
                            <p className='text-white pt-2'>Explore the high-tech, low-life world where the lines between</p>
                         </div>
                    </div>

                    <div className='pt-10'>
                        <h1 className='text-white text-[36px] '>Art and <span className='block'>Design</span> </h1>
                        <p className='text-white w-[200px] mt-7'>Feast your eyes on stunning visuals and concept art that bring the cyberpunk</p>
                    </div>
                    <div className='w-[200px] h-[150px] bg-gray-700/40 mt-25 border-2 text-center  border-amber-600  rounded-[10px]  '>
                       <h1 className='gradient-text text-[50px] font-semibold'>17+</h1>
                       <p className='text-white text-[20px] font-medium'>Years of <span className='block'>Experiences</span> </p>
                    </div>
                </div>
            </Container>
            <div className='  border  border-amber-600  '></div>

        </div>
    )
}

export default Banner
