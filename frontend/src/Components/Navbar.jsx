import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const [isLoggedIn, setIsLoggedIn] = useState(
        localStorage.getItem("isLoggedIn") === "true"
    );

    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn");

        setIsLoggedIn(false);

        navigate("/login");
    };

    return (
        <nav>

            <Link to="/">Home</Link>

            {isLoggedIn ? (
                <>
                    <Link to="/cart">Cart</Link>

                    <button onClick={handleLogout}>
                        Logout
                    </button>
                </>
            ) : (
                <>
                    <Link to="/login">Login</Link>

                    <Link to="/register">Register</Link>
                </>
            )}

        </nav>
    );
}

export default Navbar;