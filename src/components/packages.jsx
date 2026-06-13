import { FaLocationDot } from "react-icons/fa6";
import { FaCalendarAlt } from "react-icons/fa";
import { IoPerson } from "react-icons/io5";

import Navbar from "./navbar";
import "./packages.css"
import dallol from "../assets/dallol.avif";
import eth from "../assets/eth.jpg";
import omo from "../assets/omo.jpg";
import harar from "../assets/h.jpg";
import s from "../assets/s.png";

export default function Packages(){
  const packs=[{
    id:1,
    img:s,
    city:"Simien Mountains",
    day:"7",
    person:"1",
    price:"40,000",
    star:"⭐⭐⭐⭐⭐",
    de:"The Simien Mountains are one of Ethiopia’s most popular destinations. Sitting just north of Gondar, it’s easily accessible along the northern circuit of Ethiopia. Comprising 220 square kilometres of peaks, plateaus, vistas and valleys, the park offers stunning viewpoints and some of the best trekking routes in Africa."
  },{
    id:2,
    img:dallol,
    city:"Danakil Depression",
    day:"8",
    person:"1",
    price:"80,000",
    star:"⭐⭐⭐⭐",
    de:"The Danakil Depression formed from the continental drift of the African and Asian tectonic plates. As the plates drifted apart at a rate of 1-2 cm per year, they leave behind a geological depression, known as the Danakil Depression (or Afar Depression). "
  },{
    id:3,
    img:omo,
    city:"Omo Valley",
    day:"7",
    person:"1",
    price:"50,000",
    star:"⭐⭐⭐⭐⭐",
    de:"The Omo Valley, often more precisely called the Lower Omo Valley, is a place like no other. Home to a number of tribal communities, the variety and diversity of life - truly a melting pot of humanity - will blow you away. We think it's a must-visit if you want to understand Ethiopia and Africa more broadly."
  },{
    id:4,
    img:harar,
    city:"Harar",
    day:"7",
    person:"1",
    price:"30,000",
    star:"⭐⭐⭐⭐",
    de:"Harar is most famous for its Hyena Man. Feeding hyenas is actually a thing in this part of town. It all started in the 20th century when the Harari people started feeding the local hyenas to stop them from decimating their livestock. Consequently, these large, grizzled hyenas stopped searching for their own food and started coming into the city to get their red meat from the local hyena man."
  }];
  return(
    <>
    <Navbar/>
    
    <section className="packages">
    
      <h1>Awesome Packages</h1>
      <div className="p-grid">
        {packs.map(pack => (
        < PackCard key={pack.id} {...pack} />
        ))}
      </div>
    </section>
    </>
  )
}

function PackCard({ img, city, day,person, price,star,de }) {
  return (
    <div className="p-card">
      <img src={img} alt={city} />
      <div className="detail">
       <h5><FaLocationDot />{city}</h5>
       <h5><FaCalendarAlt />{day} Days</h5>
       <h5><IoPerson />
{person} Person</h5>
      </div>
     
      <h3>${price}</h3>
      <h4>{star}</h4>
       <p>{de}</p>
      <button className="btn">Book Now</button>
    </div>
  );
}