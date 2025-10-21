import {useState} from "react";
import { FaBars } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";


const Navbar = () => {
     const [isOpen, setIsOpen] = useState(false);
     const toggleMenu = () => {
          setIsOpen(!isOpen);
     }
  return (
    <nav className=" w-full h-[80px] bg-green-400 text-white">
     <div className=" lg:container mx-auto w-full h-[80px] flex justify-between items-center px-5 text-3xl">
          <h3>React practice</h3>
          <div>
               <button onClick={toggleMenu}>
                    {
                         isOpen ? <IoMdClose /> : <FaBars />
                    }
               </button>
          </div>
          <ul className=" flex justify-center items-center gap-5">
               <li>Home</li>
               <li>Products</li>
               <li>Blogs</li>
               <li>Contact</li>
               <li>About</li>
          </ul>
          <button>Login</button>
     </div>
    </nav>
  )
}

export default Navbar
