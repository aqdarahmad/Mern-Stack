import { useState } from 'react'
import { Provider, useSelector } from 'react-redux'
import DisplayUser from './DisplayUser'
import store from './redux/store'
import ChangeUser from './ChangeUser'
import Counter from './Counter'
import Posts from './Posts'
function App() {

  const userinfo = useSelector(state => state.user)

  console.log(userinfo)

  return (
    <>
      <Counter />
      <DisplayUser />
      <ChangeUser />
      <Posts/>

    </>
  )
}

export default App
