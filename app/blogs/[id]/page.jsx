'use client'
import { assets, blog_data } from '@/Assets/assets'
import Footer from '@/Components/Footer'
import axios from 'axios'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

const page = ({params}) => {

    const [data, setData] = useState(null)
    const [blogId, setBlogId] = useState(null)

    useEffect(() => {
        // In Next.js 13+ app router, params is a Promise
        const getParams = async () => {
            const resolvedParams = await params
            setBlogId(resolvedParams.id)
        }
        getParams()
    }, [params])

    const fetchBlogData = async () => {
        if (!blogId) return
        try {
            const response = await axios.get('/api/blog',{
                params:{
                    id: blogId
                }
            })
            setData(response.data)
        } catch (error) {
            console.error('Error fetching blog:', error)
        }
    }

    useEffect(() => {
        fetchBlogData()
    }, [blogId])

  if (!blogId) {
    return <div className='p-10 text-center'>加载中...</div>
  }

  if (!data) {
    return <div className='p-10 text-center'>加载中...</div>
  }

  if (data.error) {
    return (
      <div className='p-10 text-center'>
        <h1 className='text-2xl font-semibold mb-4'>博客未找到</h1>
        <Link href='/' className='text-blue-600 underline'>返回首页</Link>
      </div>
    )
  }

  return (
    <>
      <div className='bg-gray-200 py-5 px-5 md:px-12 lg:px-28'>
          <div className='flex justify-between items-center'>
          <Link href='/'>
              <Image src={assets.logo} width={180} alt="" className='w-[130px] sm:w-auto' />
          </Link>
              <button className='flex items-center gap-2 font-medium py-1 px-3 sm:py-3 sm:px-6 border border-black
              '>开始<Image src={assets.arrow} alt="" />
              </button>
          </div>
          <div className='text-center my-24'>
          <h1 className='text-2xl sm:text-5xl font-semibold max-w-[700px] mx-auto'>{data.title}</h1>
          <Image className='mx-auto mt-6 border border-white rounded-full' src={data.authorImg} width={60} height={60} alt="" />
          <p className='mt-1 pb-2 text-lg max-w-[740px] mx-auto'>{data.author}</p>
          </div>
      </div>
      <div className='mx-5 max-w-[800px] md:mx-auto mt-[-100px] mb-10'>
          <Image className='border-4 border-white' src={data.image} width={1280} height={720} alt=''/>
          <h1 className='my-8 text-[26px] font-semibold'>介绍:</h1>
          <h1 className='my-3'>{data.intro}</h1>
          <p className='my-5'>{data.description}</p>
       
          <div className='my-24'>
              <p className='text-black font font-semibold my-4'>分析这篇文章</p>
              <div className='flex'>
                  <Image src={assets.facebook_icon} width={50} alt="" />
                  <Image src={assets.twitter_icon} width={50} alt="" />
                  <Image src={assets.googleplus_icon} width={50} alt="" />
              </div>
          </div>
      </div>
      <Footer />
    </>
  )
}

export default page