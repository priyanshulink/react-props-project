import React from 'react'

const Image = ({backImg}) => {
  return (
    <div className='relative'>
      <img className='border-lg h-40 w-100 px-1.5 py-1.5 rounded-3xl' src={backImg} alt="cloud img" />
        <button className='absolute top-3 right-4 bg-white text-black font-bold py-2 px-4 rounded-full'>
         Follow +
        </button>
    </div>
  )
}

export default Image
