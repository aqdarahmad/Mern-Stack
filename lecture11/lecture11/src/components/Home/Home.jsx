import './home.css';
import poster from '../../assets/imags/poster.png';


export default function Home() {
  return (
    <div className="home-container">
      <img src={poster} className="poster-img" alt="Post" />
    </div>
  );
}
