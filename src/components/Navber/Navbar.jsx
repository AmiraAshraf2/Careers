import logo from "../../assets/logo.svg"
import './Navbar.css'

function Navbar() {
    return (
        <>
            <div className="nav-container">
                <div>
                    <img src={logo} alt="logo" />
                </div>
                <div className="nav-links-container ">
                    <ul className="list-none flex gap-[28px]">
                        <li><a href="">Home</a></li>
                        <li><a href="">Find Jobs</a></li>
                        <li><a href="">About Us</a></li>
                        <li><a href="">Contact</a></li>

                    </ul>
                    <div className="button-container">

                        <button className="regis-btn">Register</button>
                        <button className="login-btn">Sign Up</button>
                    </div>


                </div>
            </div>
        </>
    )
}

export default Navbar