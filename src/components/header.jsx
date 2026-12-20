import { Link } from "react-router-dom"
function Header(){
  return<>
 <header className=" ">
  <nav className="flex justify-between p-5 bg-gray-800 text-white">
    <h1>logo</h1>
      <ul className="flex  gap-6 ">
        <li> <Link to="/">Home</Link></li>

        <Link to="/about">About</Link>

        <Link to="/contact">Contact</Link>
  </ul>
      </nav>
    </header>
  </>

}
export default Header