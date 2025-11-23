import React from 'react'

const Btn = ({ btn }) => {
    return (
        <div>
            <button className='px-9 py-2 bg-linear-to-r from-[#F0B71F] to-[#E03609] text-white font-medium  tracking-[1px] rounded-[5px] cursor-pointer'>{btn}</button>
        </div>
    )
}

export default Btn
