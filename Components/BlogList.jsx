import React, { useEffect, useState } from 'react'
import { blog_data, assets } from '@/Assets/assets'
import BlogItem from './BlogItem'
import axios from 'axios';

function BlogList() {

    const [menu, setMenu] = useState("所有");
    const [blogs, setBlogs] = useState([])

    const fetchBlogs = async () => {
        const respons = await axios.get('/api/blog')
        setBlogs(respons.data.blogs)
    }

    useEffect(() => {
        fetchBlogs()
    }, [])

  return (
    <div>
        <div className='flex justify-center gap-6 my-10'>
            <button onClick={()=>setMenu('所有')} className= {menu==="所有" ?`bg-black text-white py-1 px-4 rounded-sm` : ""}>所有</button>
            <button onClick={()=>setMenu('日记')} className= {menu==="日记" ?`bg-black text-white py-1 px-4 rounded-sm` : ""}>日记</button>
            <button onClick={()=>setMenu('资源')} className= {menu==="资源" ?`bg-black text-white py-1 px-4 rounded-sm` : ""}>资源</button>
            <button onClick={()=>setMenu('推荐')} className= {menu==="推荐" ?`bg-black text-white py-1 px-4 rounded-sm` : ""}>推荐</button>
        </div>
        <div className='flex flex-wrap justify-around gap-1 gap-y-10 mb-16 xl:mx-24'>
        {blogs?.filter((item) => menu === "所有" ? true : item.category === menu).map((item, index) => (
            <BlogItem key={index} id={item.id} image={item.image} title={item.title} intro={item.intro} description={item.description} category={item.category} />
        )) || <p>加载博客...</p>}
        </div>
    </div>
  )
}

export default BlogList