'use client'
import { assets } from '@/Assets/assets'
import axios from 'axios'
import Image from 'next/image'
import React, { useState } from 'react'
import { toast } from 'react-toastify'

function page() {

    const [image,setImage] = useState(null)
    const [data,setData] = useState({
        title:"",
        intro:"",
        description:"",
        category:"资源",
        author:"Mikey",
        authorImg:"/author_img.png"
    })

    const onChangeHandler = (event) => {
        const name = event.target.name
        const value = event.target.value
        setData(data=>({...data,[name]:value}))
    }

    const onSubmitHandler = async (e) => {
        e.preventDefault()
        const formData = new FormData()
        formData.append('title',data.title)
        formData.append('intro',data.intro)
        formData.append('description',data.description)
        formData.append('category',data.category)
        formData.append('author',data.author)
        formData.append('authorImg',data.authorImg)
        formData.append('image',image)
        const respons = await axios.post("/api/blog", formData)
        if(respons.data.success){
            toast.success(respons.data.msg)
            setImage(null)
            setData({
                title:"",
                intro:"",
                description:"",
                category:"资源",
                author:"MikeyD",
                authorImg:"/author_img.png"
            })
        }
        else{
            toast.error("Error")
        }
    }


  return (
    <>
        <form onSubmit={onSubmitHandler} className='pt-5 px-5 sm:pt-12 sm:pl-16'>
            <p className='text-xl'>Upload thumbnail</p>
            <label htmlFor='image'>
                <Image src={!image?assets.upload_area:URL.createObjectURL(image)} width={140} height={20} alt="" className='mt-4' />
                <input onChange={(e)=>setImage(e.target.files[0])} type="file" id="image" hidden required/>
            </label>
            <p className='text-xl mt-4'>Blog title</p>
            <input name="title" onChange={onChangeHandler} value={data.title} className='w-full sm:w-[500px] mt-4 px-4 py-3 border' type='text' placeholder='Type Here' required />
            <p className='text-xl mt-4'>Blog intro</p>
            <input name="intro" onChange={onChangeHandler} value={data.intro} className='w-full sm:w-[500px] mt-4 px-4 py-3 border' type='text' placeholder='Type Intro Here' required />
            <p className='text-xl mt-4'>Blog description</p>
            <textarea name="description" onChange={onChangeHandler} value={data.description} className='w-full sm:w-[500px] mt-4 px-4 py-3 border' type='text' placeholder='Write content here' rows={6} required />
            <p className='text-xl mt'>Blog category</p>
            <select name='category' onChange={onChangeHandler} value={data.category} className='w-40 mt-4 px-4 py-3 border text-gray-500'>
                <option value="日记">日记</option>
                <option value="资源">资源</option>
                <option value="推荐">推荐</option>
            </select>
            <br />
            <button type='submit' className='mt-8 w-40 h-12 bg-black text-white'>ADD</button>
        </form>
    </>
  )
}

export default page