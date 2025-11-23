import React from 'react'
import Container from './Container'
import Btn from './Btn'

const Protal = () => {
    return (
        <div>
            <Container>
                <div className='border-l-2 border-r-2 border-amber-600 min-h-screen px-[63px] py-[63px]'>
                    <div className='flex gap-20 '>
                        <div className='w-[500px] h-[450px]'>
                            <img src="/protal.png" alt="" />
                        </div>
                        <div className='w-[500px] h-[450px]'>
                            <h1 className='text-[55px] font-bold text-white w-[500px] leading-15 pt-6'>Your <span className='gradient-text'>Portal to a Gritty, </span>  Tech-Driven <span className='block'>Future.</span></h1>
                            <p className='text-white text-[18px] font-medium w-[500px] leading-7 mt-12'>A realm where advanced technology meets dystopian reality. Our website is your gateway to a universe of neon lights, gritty streets, and cybernetic enhancements. </p>
                            <div className='flex gap-5 pt-10'>
                                <Btn btn="Read More" />
                                <button className='px-9 py-2 border-amber-700 border-2   font-medium tracking-[1px] rounded-[5px] cursor-pointer gradient-text '>Learn More</button>
                            </div>
                        </div>
                    </div>



                    <div className='mt-30'>
                        <div className='text-center'>
                            <h1 className='text-white text-[55px] font-bold leading-15 '>Frequently Asked <span className='block gradient-text'>Questions</span> </h1>
                            <p className='text-white  text-[18px] font-medium mt-[37px] leading-5'>A realm where advanced technology meets dystopian reality. Our website is your gateway to a universe <span className='block'>of neon lights, gritty streets, and cybernetic enhancements.</span>  </p>
                            
                        </div>

                        <div className='flex justify-between mt-20 '>
                            <div className='flex gap-8'> 
                                <h1 className='text-[48px] font-medium gradient-text'>01.</h1>
                                <div className='pt-3'>
                                    <h1 className='text-[24px] text-white font-semibold'>How d I stay updated on new content <span className='block'> and events?</span></h1>
                                    <p className=' font-medium text-white  pt-7'>A realm where advanced technology meets dystopian<span className='block'>reality. Our website is your gateway....</span> </p>
                                    <div className='border-amber-700 border-2 mt-6'></div>
                                </div>
                            </div>
                            <div className='flex gap-8'>
                                <h1 className='text-[48px] font-medium gradient-text'>02.</h1>
                                <div className='pt-3'>
                                    <h1 className='text-[24px] text-white font-semibold'>How can I contact customer cyber<span className='block'> punk support?</span></h1>
                                    <p className=' font-medium text-white  pt-7'>A realm where advanced technology meets dystopian <span className='block'>reality. Our website is your gateway....</span> </p>
                                    <div className='border-amber-700 border-2 mt-6'></div>
                                </div>
                            </div>
                        </div>
                        <div className='flex justify-between mt-10'>
                            <div className='flex gap-8'>
                                <h1 className='text-[48px] font-medium gradient-text'>03.</h1>
                                <div className='pt-3'>
                                    <h1 className='text-[24px] text-white font-semibold'>Can I purchase cyberpunk-themed <span className='block'>merchandise? </span></h1>
                                    <p className=' font-medium text-white  pt-7'>A realm where advanced technology meets dystopian <span className='block'>reality. Our website is your gateway....</span> </p>
                                    <div className='border-amber-700 border-2 mt-6'></div>
                                </div>
                            </div>
                            <div className='flex gap-8'>
                                <h1 className='text-[48px] font-medium gradient-text'>04.</h1>
                                <div className='pt-3'>
                                    <h1 className='text-[24px] text-white font-semibold'>How d I stay updated on new content <span className='block'> and events?</span></h1>
                                    <p className=' font-medium text-white pt-7'>A realm where advanced technology meets dystopian <span className='block'>reality. Our website is your gateway....</span> </p>
                                    <div className='border-amber-700 border-2 mt-6'></div>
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

export default Protal
