import React from 'react'
import Image from './Image'
import Profile from './profile'
import Name from './Name'
import Position from './Position'
import Socialmedia from './Socialmedia'
import Socialicon from './Socialicon'

const Card = ({users}) => {
  return (
    <div className='bg-white h-100 w-70 border-lg rounded-3xl '>
    <Image backImg={users.backImg} />
     <Profile profileImg={users.profileImg}/>
    <Name Name={users.name}/>
    <Position Position={users.position}/>

    <Socialmedia socialmedia={{ 
    like: users.like, 
    post: users.post, 
    view: users.view 
  }} />

  <Socialicon icon= {{
    instagram: users.instagram,
    x: users.x,
    linkedin: users.linkedin
  }}
  
  />
    </div>
  )
}

export default Card
