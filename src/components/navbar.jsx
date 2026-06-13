import { Link } from "react-router-dom"
import { FaPlaneDeparture } from "react-icons/fa"

export default function Navbar() {

  return (
    <nav className="fixed top-0 left-0 w-full px-[8%] py-6 min-h-[70px] flex items-center justify-between bg-white/10 backdrop-blur-md shadow-[0_8px_32px_0_rgba(255,255,255,0.05)] border-b border-white/20 z-50">

      {/* Logo */}
      <div className="text-3xl font-black flex items-center gap-3 tracking-wide text-white drop-shadow-[0_0_10px_rgba(112,226,255,0.6)]">
        <FaPlaneDeparture className="text-[#70e2ff] text-4xl " />
        <span className="text-[#70e2ff] text-4xl ">
          Travel
        </span>
      </div>

      {/* Links */}
      <ul className="flex gap-10 text-xl font-semibold ">

        <li className="text-[#70e2ff] drop-shadow-[0_0_12px_#70e2ff] transition duration-300 hover:text-white hover:drop-shadow-none">
          <Link to="/home">Home</Link>
        </li>

        <li className="text-[#70e2ff] drop-shadow-[0_0_12px_#70e2ff] transition duration-300 hover:text-white hover:drop-shadow-none">
          <Link to="/about">About Us</Link>
        </li>

        <li className="text-[#70e2ff] drop-shadow-[0_0_12px_#70e2ff] transition duration-300 hover:text-white hover:drop-shadow-none">
          <Link to="/tours">Tours</Link>
        </li>

        <li className="text-[#70e2ff] drop-shadow-[0_0_12px_#70e2ff] transition duration-300 hover:text-white hover:drop-shadow-none">
          <Link to="/packages">Packages</Link>
        </li>

        <li className="text-[#70e2ff] drop-shadow-[0_0_12px_#70e2ff] transition duration-300 hover:text-white hover:drop-shadow-none ">
          <Link to="/contact">Contact</Link>
        </li>

      </ul>

    </nav>
  )
}