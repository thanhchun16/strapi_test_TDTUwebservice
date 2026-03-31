import React from 'react'
import {Navbar, Footer, BlogContent_CPN} from "../components";
const BlogContent_Page = ({blogs}) => {
  console.log("BlogContent_Page")
  console.log(blogs)
  return (
    <div>
        <Navbar />
        <BlogContent_CPN blogs={blogs} />
        <Footer /> 
    </div>
  )
}

export default BlogContent_Page