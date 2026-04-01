import React from 'react'

const TailwindPractise = () => {
  return (
    <div>
      <div className='flex flex-row justify-evenly mt-5 items-center border-black font-bold text-center md:flex flex-wrap group'>
        <div className='w-30 h-30 border-black bg-green-400 text-center rounded-3xl pt-11 duration-300 ease-in-out hover:bg-blue-500 group-hover:scale-110 shadow-md shadow-cyan-500'>1</div>
        <div className='w-30 h-30 border-black bg-red-400 rounded-3xl pt-11 duration-500 ease-in-out hover:bg-green-400 hover:scale-110 shadow-lg shadow-black'>2</div>
        <div className='w-30 h-30 border-black bg-blue-400 rounded-3xl pt-11 hover:bg-amber-300 duration-700 ease-in-out hover:scale-110  translate shadow-xl shadow-amber-300'>3</div>
     
      </div>
      <div className='flex justify-evenly items-center mt-10  text-left font-bold '>
       <div className='w-100 h-100 border-black rounded-2xl bg-gray-200 flex flex-col justify-evenly items-center  shadow-lg shadow-emerald-950 group'>
        <img src='https://images.unsplash.com/photo-1774070057056-1d5f8fe04494?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8'
        className='w-81 h-55 rounded-2xl  hover:duration-600 ease-in group-hover:scale-110
         shadow-lg shadow-black
        '
        />
        <div className='flex flex-col justify-between align-bottom  p-5 text-left'>
        <h2 className='text-2xl m-3'>Card 2</h2>
            <p className='text-xl'>Priyash Chandrashekhar Manwatkar</p>
            </div>
             </div>
      <div className='w-100 h-100 border-black rounded-2xl bg-gray-200 flex flex-col justify-evenly items-center  shadow-lg shadow-emerald-950'>
        <img src='https://images.unsplash.com/photo-1774070057056-1d5f8fe04494?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8'
        className='w-81 h-55 rounded-2xl  hover:duration-600 ease-in hover:scale-110
         shadow-lg shadow-black
        '
        />
        <div className='flex flex-col justify-between align-bottom  p-5 text-left'>
        <h2 className='text-2xl m-3'>Card 2</h2>
            <p className='text-xl'>Priyash Chandrashekhar Manwatkar</p>
            </div>
             </div>
      
       <div className='w-100 h-100 border-black rounded-2xl bg-gray-200 flex flex-col justify-evenly items-center  shadow-lg shadow-emerald-950'>
        <img src='https://images.unsplash.com/photo-1774070057056-1d5f8fe04494?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8'
        className='w-81 h-55 rounded-2xl  hover:duration-600 ease-in hover:scale-110
         shadow-lg shadow-black
        '
        />
        <div className='flex flex-col justify-between align-bottom  p-5 text-left'>
        <h2 className='text-2xl m-3'>Card 2</h2>
            <p className='text-xl'>Priyash Chandrashekhar Manwatkar</p>
            </div>
             </div>
       
      
      </div>
    </div>
  )
}

export default TailwindPractise
