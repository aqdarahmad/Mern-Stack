import React from 'react'
import './navitem.css'
import {useNavigate} from 'react-router-dom'

function Navitem( {title , link}) {
    const handleclick=()=>{
       navigate(link)
    }

    const navigate = useNavigate();
  return (
   <li className="navitem"onClick={handleclick}>{title}

   </li>
  )
}

export default Navitem