import React from 'react'
import {Navbar, Blogs, Footer, Hero} from "../components";
const Homepage = ({blogs}) => {
  console.log("Homepage")
  console.log(blogs)
  return (
    <div>
        <Navbar />
        <Hero />
        <Blogs blogs={blogs} /> 
        <Footer /> 
    </div>
  )
}

export default Homepage