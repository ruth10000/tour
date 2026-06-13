import "./home.css"
import axum from "../assets/axum.jpg"
import lalibela from "../assets/lalibela.jpg"
import Navbar from "./navbar";
import Logout from "./logout";

export default function Home() {
  return (
    <>
      <section className='home'>
        <Navbar/>
        
        <div className='home-content'>
          <h3>Welcome To</h3>
          <h1>HomeLand</h1>
          <p>We organize tours in Ethiopia.</p>
          <p>Discover the beauty of your home country with HomeLand tour</p>
        </div>
        
      </section>

    </>
  );
}


