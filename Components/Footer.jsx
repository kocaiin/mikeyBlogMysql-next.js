"use client";
import { assets } from '@/Assets/assets'
import Image from 'next/image'
import React from 'react'

function Footer() {
  return (
    <div className='flex justify-around flex-col gap-2 sm:gap-0 sm:flex-row bg-black py-5 items-center'>
      <Image src={assets.logo_light} alt="" width={120}></Image>
      <p className='text-sm text-white'>All right reserved. Copyright @Mikey</p>
      <div className='flex'>
      <a
  href="https://qm.qq.com/q/gB9ilfNutq"
  target="_blank"
  rel="noopener noreferrer"
>
        <Image src={assets.facebook_icon} alt="" width={40} />
        </a>
        <Image src={assets.twitter_icon} alt="" width={40} />
        <Image src={assets.googleplus_icon} alt="" width={40} />
      </div>
    </div>
  )
}

export default Footer