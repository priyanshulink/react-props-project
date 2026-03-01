import React from 'react'

const profile = ({profileImg}) => {
  return (
    <div className='relative'>
      <img className='h-20 w-20 border-2 border-solid border-white rounded-full bg-blue-500 absolute bottom-1 left-6' src={profileImg} alt="profile-img" />

    </div>
  )
}

export default profile
