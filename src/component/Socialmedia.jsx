import React from 'react'

const Socialmedia = ({socialmedia}) => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 
                rounded-2xl shadow-md 
                px-8 py-6 text-center m-3">
  <div className="flex justify-between">
    <div>
      <h2 className="text-xl font-bold">{socialmedia.like}K</h2>
      <p className="text-gray-500">Likes</p>
    </div>
    <div>
      <h2 className="text-xl font-bold">{socialmedia.post}</h2>
      <p className="text-gray-500">Posts</p>
    </div>
    <div>
      <h2 className="text-xl font-bold">{socialmedia.view}K</h2>
      <p className="text-gray-500">Views</p>
    </div>
  </div>
</div>
)
}

export default Socialmedia
