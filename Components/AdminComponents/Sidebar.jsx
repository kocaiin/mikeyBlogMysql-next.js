import { assets } from '@/Assets/assets'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function Sidebar() {
  return (
    <div className='flex flex-col bg-slate-100'>
        <div className='px-2 sm:pl-14 py-3 border border-black'>
            <Image src={assets.logo} width={120} alt='' />
        </div>
        <div className='w-28 sm:w-80 h-[100vh] relative py-12 border border-black'>
            <div className='w-[50%] sm:w-[80%] absolute right-10'>
                <Link href='/admin/addProduct' className='flex items-center border border-black gap-3 font-medium px-3 py-2 bg-white mr-4'>
                    <Image src={assets.add_icon} alt="" width={28} /><p>添加博客</p>
                </Link>
                <Link href='/admin/blogList' className='mt-5 flex items-center border border-black gap-3 font-medium px-3 py-2 bg-white mr-4'>
                    <Image src={assets.blog_icon} alt="" width={28} /><p>博客列表</p>
                </Link>
                <Link href='/admin/messages' className='mt-5 flex items-center border border-black gap-3 font-medium px-3 py-2 bg-white mr-4'>
                    <Image src={assets.email_icon} alt="" width={28} /><p>信息</p>
                </Link>
            </div>
        </div>
    </div>
  )
}

export default Sidebar