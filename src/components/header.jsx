import { NavLink } from "react-router-dom";
import "../css/header.css";

const navLinks = [
    { label: "Home", path: "/" },
    { label: "Blog", path: "/blog" },
    { label: "Sponsors", path: "/sponsors" },
    { label: "Register", path: "/register" },
    { label: "Enquiry", path: "/enquiry" },
];

const Header = () => {
    return (
        <nav className="header">

            <div className="header-inner">
                <div className="logo">
                    <NavLink to="/" className="logoNav">
                        Marathon
                    </NavLink>
                </div>

                <div className="nav-links">
                    {navLinks.map((item, index) => (
                        <NavLink
                            key={index}
                            to={item.path}
                            className={({ isActive }) =>
                                isActive ? "nav-link active" : "nav-link"
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </div>
            </div>

        </nav>
    );
};

export default Header;

