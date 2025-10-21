import {useState} from "react";
import { FaBars } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";

const Navbar = () => {
     const [isOpen , setIsOpen] = useState(false);
     const toggleMenu = () => {
          setIsOpen(!isOpen);
     }
  return (
    <nav className=" w-full h-[80px] bg-green-700 text-white relative">
     <div className=" lg:container mx-auto w-full h-[80px] flex justify-between items-center px-5 text-3xl">
          <h3 className=" hidden md:block uppercase text-3xl font-bold">robin</h3>
          <div className="md:hidden">
               <button onClick={toggleMenu}>
                    {
                         isOpen ? <IoMdClose /> : <FaBars />
                    }
               </button>
          </div>
          <ul className=" hidden md:flex justify-center items-center gap-5">
               <li>Home</li>
               <li>Products</li>
               <li>Blogs</li>
               <li>Contact</li>
               <li>About</li>
          </ul>
          <button className=" hidden md:block">Login</button>

          <div className={ `md:hidden w-full absolute bg-red-500 top-full left-0 py-3 ${isOpen ? 'block' : 'hidden'}`}>
               <ul className=" flex flex-col justify-center items-center hover:cursor-pointer ">
               <li>Home</li>
               <li>Products</li>
               <li>Blogs</li>
               <li>Contact</li>
               <li>About</li>
               <button className=" hover:cursor-pointer">Login</button>
          </ul>
          </div>
          <h1 className={` md:hidden uppercase font-bold absolute top-5 left-66 ${isOpen ? 'block' : 'hidden'}`} >robin</h1>
     </div>
    </nav>
  )
}

export default Navbar
