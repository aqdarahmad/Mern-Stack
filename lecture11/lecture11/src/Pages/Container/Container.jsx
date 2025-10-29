
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer'
import { Outlet } from 'react-router-dom';

export default function Container() {
  return (
    <div>

        <Navbar logo={"posts logo"}/>
        <Outlet/>
        <Footer/>
    </div>
  )
}
