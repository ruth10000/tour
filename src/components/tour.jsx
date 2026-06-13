import "./tours.css"
import axum from "../assets/axum.jpg"
import tedi from "../assets/tedi.jpg"
import minilik from "../assets/minilik.jpg"
import gishen from "../assets/gishen.jpg"
import lalibela from "../assets/lalibela.jpg"
import Navbar from "./navbar";

export default function Tours() {
  const tours = [
    {
      id: 1,
      img: axum,
      place: "Axum",
      description: " An ancient city and UNESCO site known for its towering stelae, archaeological ruins, and historical significance as the seat of the Aksumite Empire.",
      price: "50,000 Birr"
    },
    {
      id: 2,
      img: lalibela,
      place: "Lalibela",
      description: "Known as the 'New Jerusalem,' this UNESCO World Heritage site features 11 monolithic rock-cut churches, representing the pinnacle of Ethiopian spiritual history.",
      price: "50,000 Birr"
    },
    {
      id: 3,
      img: gishen,
      place: "Gishen Historic Route",
      description: "Full cultural experience with local guides",
      price: "45,000 Birr"
    },
    {
      id: 4,
      img: minilik,
      place: "Minilik Tour",
      description: "Spiritual journey through Ethiopia's heritage",
      price: "5,000 Birr"
    },
    {
      id: 4,
      img: tedi,
      place: "ati Tewodrow Statu ",
      description: "Spiritual journey through Ethiopia's heritage",
      price: "55,000 Birr"
    }
  ];

  return (
    <>      <Navbar />
  <section className="tours-page">
      
      <h1 className="title">Our Tours</h1>

      <div className="tour-grid">
        {tours.map(tour => (
          <TourCard key={tour.id} {...tour} />
        ))}
      </div>
    </section>   
    </>
   
  );
}

function TourCard({ img, place, description, price }) {
  return (
    <div className="tour-card">
      <img src={img} alt={place} />
      <h2>{place}</h2>
      <p>{description}</p>
      <h3>{price}</h3>
      <button className="btn">Book Now</button>
    </div>
  );
}