import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import Footer from './components/Footer/Footer';
import Navbar from './components/Navbar/Navbar';
import Navitem from './components/Navbar/Navitem';
import Post from './components/Post/Post';
import Students from './components/Students/Students';
import Student from './components/Students/Student';
import Home from './components/Home/Home';
import Createpost from './components/Createpost/Createpost';
import Home2 from './Pages/Home2/Home2';
import Studentspage from './Pages/Studentspages/Studentspage';
import AppRoutes from './components/AppRoutes/AppRoutes';

export default function App() {



  return (

    <div>
      <Navbar logo={"Posts Blog"}>
        <Navitem title={"Home"} link={"/"} />
        <Navitem title={"Students"} link={"/students"} />
        <Navitem title={"Posts"} link={"/posts"} />
        <Navitem title={"Create Posts"} link={"/createpost"} />

      </Navbar>

      <AppRoutes />

      <Footer />
    </div>

  )
}
