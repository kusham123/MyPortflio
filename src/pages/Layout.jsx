import React from 'react'
import Navbar from '../component/Navbar'
import Footer from '../component/Footer'

const Layout = ({children})=> {
  return (
    <div>
      <Navbar />
       <main className="min-h-screen bg-[#0d1b2a] text-white flex flex-col">
        {children}
       </main>
      <Footer />
    </div>
  )
}

export default Layout
