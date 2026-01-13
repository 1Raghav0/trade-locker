import React from 'react'
import Sidebar from './components/sidebar'
import Main from './components/main'
import Footer from './components/footer'

const App = () => {
  return (
    <div className="flex h-screen">
  <Sidebar />

  <div className="flex flex-1 flex-col p-2 gap-4 bg-black">
    <Main className="flex-1 " />
    <Footer />
  </div>
</div>

  )
}

export default App