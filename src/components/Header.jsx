import { Link } from "react-router-dom"

const Header = () => {
  return (
    <>
        <header className="w-full h-[100px] bg-white shadow-lg sticky top-0">
            <div className="header  flex justify-between w-[90%] mx-auto h-full items-center">
                <div className="logo">
                    <Link to="/"><img className="w-[70px] h-[70px] rounded-full" src="https://imgs.search.brave.com/ApC0HMILHKc1tA7gcugwL8rRr8CdP0YeNFqIxBaLuYo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNjgv/NzA4LzE0Ni9zbWFs/bC9hd2Vzb21lLWEt/ZmFzaGlvbi13b21h/bi1zaWxob3V0dGUt/YS1mYXNoaW9uLXdv/bWFuLXdpdGgtaGF0/LWxvZ28tZGVzaWdu/LXZlY3Rvci5qcGc" alt="" /></Link>
                </div>
                <nav>
                    <ul className="flex gap-[20px]">
                        <li>
                            <Link to="/" className="text-black text-xl hover:text-gray-800 ">Home</Link>
                        </li>
                        <li>
                            <Link to="/products" className="text-black text-xl hover:text-gray-700">Products</Link>  
                        </li>
                        <li><Link to="/about" className="text-black text-xl hover:text-gray-700">About</Link></li>
                        <li><Link to="/contact" className="text-black text-xl hover:text-gray-700">Contact Us</Link></li>
                    </ul>
                </nav>
            </div>
        </header>
    </>  
    )
}

export default Header