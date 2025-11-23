import React from 'react'
import Container from './Container'

const Into = () => {
    return (
        <div>
            <Container>
                <div className='border-l-2 border-r-2 border-amber-600 min-h-screen px-20 py-[150px]'>
                    <div className='text-center'>
                        <h1 className='text-white text-[55px] font-bold'>Dive into the Cybernetic <span className='block gradient-text'>Universe</span> </h1>
                        <p className='text-white  text-[18px] font-medium mt-[37px]'>A realm where advanced technology meets dystopian reality. Our website is your gateway to a universe <span className='block'>of neon lights, gritty streets, and cybernetic enhancements.</span>  </p>
                    </div>

                    <div className='flex gap-5 mt-[99px] '>
                        <div className='flex gap-4 w-[413px] h-[156px]'>
                            <div className='mt-2'>
                                <img src="/service1.png" alt="" />
                            </div>
                            <div>
                                <h2 className='text-white text-[28px] font-medium '>Discover the Future</h2>
                                <p className='text-white w-[250px] mt-3  '>Explore the high-tech, low-life world where the lines between <span className='block'>humanity</span>  </p>
                            </div>
                        </div>
                        <div className='flex gap-4 w-[413px] h-[156px]'>
                            <div className='mt-2'>
                                <img src="/Services2.png" alt="" />
                            </div>
                            <div>
                                <h2 className='text-white text-[28px] font-medium '>Explore Features</h2>
                                <p className='text-white w-[250px] mt-3'>Explore the high-tech, low-life world where the lines between <span className='block'>humanity</span>  </p>
                            </div>
                        </div>
                        <div className='flex gap-4 w-[413px] h-[156px]'>
                            <div className='mt-2'>
                                <img src="/Services3.png" alt="" />
                            </div>
                            <div>
                                <h2 className='text-white text-[28px] font-medium '>Stay Connected</h2>
                                <p className='text-white w-[250px] mt-3'>Explore the high-tech, low-life world where the lines between <span className='block'>humanity </span> </p>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
            <div className='  border  border-amber-600  '></div>
        </div>
    )
}

export default Into
