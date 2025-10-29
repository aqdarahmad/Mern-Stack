import React from 'react'
import { useSelector } from 'react-redux'

export default function DisplayUser() {
  const userinfo = useSelector(state => state.user)
  console.log(userinfo)
  return (
    <div>

      <h1>{userinfo.name}</h1>
      <h1>{userinfo.univ}</h1>
    </div>
  )
}
