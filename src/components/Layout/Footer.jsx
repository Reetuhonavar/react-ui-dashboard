import React from 'react'

function Footer(){
    return (
        <div className="p-10">
            <div className="flex justify-center items-center text-[14px]">
                <p>© Copyright 2025 NetBramha Studio LLP. All Rights Reserved.</p>
            </div>
            <div className="flex justify-center gap-2 md:gap-6 items-center mt-3">
                <a className='underline text-[14px]' href="">FAQs</a>
                <a className='underline text-[14px]' href="">Terms and Conditions</a>
                <a className='underline text-[14px]' href="">Privacy Policy</a>
                <a className='underline text-[14px]' href="">Raise a Dispute</a>
            </div>
        </div>
    )
}

export default Footer;