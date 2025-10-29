import React, { useRef } from 'react'

import { useDispatch } from 'react-redux'
import { setUser } from './redux/userSlice'

export default function ChangeUser() {
    const dispatch = useDispatch()

    const nameinputref = useRef(null)
    const univinputref = useRef(null)

    const handlechangeuser =() =>{

        const name = nameinputref.current.value;
        const univ = univinputref.current.value;


      dispatch(setUser((name , univ)
      ))
    }
  return (
    <div>
        
     <input  placeholder='name' type='text' ref={nameinputref}/>
     <input placeholder = 'name' type='text' ref = {univinputref}/>
     <button onClick={handlechangeuser}>ChangeUser</button>

    </div>
  )
}
