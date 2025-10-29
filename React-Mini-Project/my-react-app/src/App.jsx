import Home from './Pages/Home';
import Detail from './Pages/Detail';
import { Routes , Route } from 'react-router-dom';
import Layout from './Components/Layout/Layout';

export default function App() {
  return (
    <>
     <Routes>
      <Route path='/' element={<Layout/>}/>
      
      <Route element={<Home/>}/>
      <Route path='/:slug' element={<Detail/>}/>
     </Routes>
    </>
  )
}
