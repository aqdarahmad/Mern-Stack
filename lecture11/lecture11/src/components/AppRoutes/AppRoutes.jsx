import React from 'react'
import Home2 from '../../Pages/Home2/Home2'
import Studentspage from '../../Pages/Studentspages/Studentspage'
import { Route, Routes } from 'react-router-dom'
import Createpost from '../Createpost/Createpost';
import Container from '../../Pages/Container/Container';

import Post from '../Post/Post';
import Postpage from '../../Pages/Postspage/Postpage';
export default function AppRoutes() {
  return (
    <div>
        <Routes>
          <Route element={<Container/>}/>
          <Route path="/" element={<Home2 />} />

          <Route path="/students" element={<Studentspage /> } />

          <Route path='/post' element={<Postpage/>}/>
        {/*   <Route path="/posts" element={
            <div className="posts">
              {
                info.map(post => <Post key={post.id} info={post} />)
              }
            </div>

          } /> */}

          <Route path="/createpost" element={<Createpost/>} />
        

       
        </Routes>
    </div>
  )
}
