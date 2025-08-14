import React from 'react'

export const  Navbar =()=> {
  return (
    <div className="max-w-screen-2xl mx-auto container px-6 md:px-40 shadow-lg h-16 flex items-center fixed">
  <div className='flex justify-between w-full'>
    <h1 className="text-2xl cursor-pointer font-bold">
      Word <span className='text-3xl text-green-500'>To</span>PDF
    </h1>
    <h1 className="text-2xl cursor-pointer mt-1 font-bold hover:scale-125 duration-300">Home</h1>
  </div>
</div>

  )
}
