'use client'
import Image from 'next/image'
import { assets } from '../Assets/assets'
import React, { useState } from 'react'
import { toast } from "react-toastify";
function Header() {
  const [content, setContent] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); // stop page refresh

    if (!content.trim()) {
      toast.error("Please enter something");
      return;
    }

    const res = await fetch("/api/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ content })
    });

    const data = await res.json();

   
  if (data.success) {
    toast.success("Message saved!");
    setContent(""); // clear input
  } else {
    toast.error("Error saving message");
  }
};
  return (
    <div className='pt-5 px-5 md:px-12 '>
      <div className='flex justify-between items-center'>
        <Image src={assets.logo} width={180} alt='logo' className='w-[130px]' />
        <button className='flex items-center gap-2 font-medium py-1 px-3 sm:py-3 sm:px-6 border-2 border-black'>开始</button>
      </div>
      <div className='text-center my-8'>
        <h1 className='text-3xl sm:text-5xl font-medium'>最新博客</h1>
        <p className='mt-10 max-w-[740px] m-auto text-xs sm:text-base'>
         ...
        </p>
        <form
        onSubmit={handleSubmit}
         className='flex justify-between max-w-[500px] sm:scale-100 mx-auto mt-10 border border-black'>
          <input type="text" placeholder='Enter your content' className='pl-4 outline-none'value={content}  onChange={(e) => setContent(e.target.value)}/>
          <button type='submit' className='border-2 border-black bg-black text-white py-4 px-4 sm:px-8 active:bg-gray-600'>
            评论或联系方式</button>
        </form>
      </div>
    </div>
  )
}

export default Header