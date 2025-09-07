import {Link} from "react-router";

const Navbar = () => {
    return (
        <nav className="navbar">
            <Link to="/">
                <p className="text-2xl font-bold text-gradient">Resume Checker</p>
            </Link>
            <div>
                <Link to="/upload" className="primary-button w-fit">
                    Upload Resume
                </Link>
                <Link to="/auth" className="primary-button w-fit ml-4">
                    SignUP/LogIn
                </Link>
            </div>
            
        </nav>
    )
}
export default Navbar
