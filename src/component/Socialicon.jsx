import React from 'react'
import { FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Socialicon = ({icon}) => {
  return (
    <div className="flex justify-center gap-5 mt-4 text-xl">
        <a href={icon.instagram} target="_blank">
          <FaInstagram className="text-pink-500 hover:scale-110 transition" />
        </a>

        <a href={icon.x} target="_blank">
          <FaXTwitter className="hover:scale-110 transition" />
        </a>

        <a href={icon.linkedin} target="_blank">
          <FaLinkedin className="text-blue-600 hover:scale-110 transition" />
        </a>
      </div>
  )
}

export default Socialicon
