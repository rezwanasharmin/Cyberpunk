import React from 'react'
import Container from './Container'
import Image from 'next/image'

const Dreams = () => {
    return (
        <div>
            <Container>
                <div className='border-l-2 border-r-2 border-amber-600 min-h-screen px-7 pb-20'>
                    <div className='flex gap-8'>
                        <div>
                            <h1 className='text-white text-[56px] font-bold w-[600px] mt-18'>Where <span className='gradient-text'>Neon Dreams & Digital</span>  Nightmares Converge.</h1>
                            <p className='text-white w-[530px] mt-8 '>A realm where advanced technology meets dystopian reality. Our website is your gateway to a universe of neon lights, gritty streets, and cybernetic enhancements. Explore the high-tech, low-life world where the lines between humanity and machinery blur.</p>
                            <div className='flex justify-between mt-10'>
                                <div>
                                    <h1 className='gradient-text text-[42px] font-semibold'>89,2K+</h1>
                                    <p className='text-white'>Discover the Future</p>
                                </div>
                                 <div>
                                    <h1 className=' gradient-text text-[42px] font-semibold'>7001+</h1>
                                    <p className='text-white'>Stories and Lore</p>
                                </div>
                                  <div>
                                    <h1 className=' gradient-text text-[42px] font-semibold'>3,124+</h1>
                                    <p className='text-white'>Art and Design</p>
                                </div>

                            </div>
                        </div>
                        <div className='mt-20'>
                            <Image
                                src="/hero1.png"
                                alt="Logo"
                                width={689}
                                height={752}
                                priority // optional
                            />
                        </div>
                    </div>

                    <div className='flex gap-8'>
                       <div className='mt-20'>
                            <Image
                                src="/hero2.png"
                                alt="Logo"
                                width={500}
                                height={752}
                                priority // optional
                            />
                        </div>
                        <div>
                           <div>
                            <h1 className='text-white text-[56px] font-bold w-[530px] mt-20'>Unveil   <span className='gradient-text'>the Secrets of the </span>Cybernetic Underworld</h1>
                            <p className='text-white w-[530px] mt-8 '>A realm where advanced technology meets dystopian reality. Our website is your gateway to a universe of neon lights, gritty streets, and cybernetic enhancements. Explore the high-tech, low-life world where the lines between humanity and machinery blur.</p>
                            <div className='w-[450px] h-[160px] pl-7  items-center flex gap-8 border border-amber-700 rounded-[10px] mt-10'>
                             
                             <div className=''>
                             <Image
                                src="/robot.png"
                                alt="Logo"
                                width={300}
                                height={90}
                                priority // optional
                            />
                             </div>
                             <div>
                                <h2 className='text-white text-[22px] font-medium'>Join the Revolution</h2>
                                <p className='text-white w-[290px] pr-[55px]'>Explore the high-tech, low-life world where the lines between humanity and machinery blur.</p>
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

export default Dreams
