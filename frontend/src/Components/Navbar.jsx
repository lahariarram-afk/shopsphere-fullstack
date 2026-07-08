import {Link} from "react-router-dom";

function Navbar({cartCount}){
    return (
        <nav
            style={{
                display:"flex",
                justifyContent:"space-between",
                alignItems:"center",
                padding:"15px 30px",
                background:"#2563eb",
                color:"white"
            }}
        >
            <h2>ShopShere</h2>
            <div style={{display:"flex",gap:"20px"}}>
                <Link to="/">Home</Link>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
                <Link to="/cart">Cart ({cartCount})</Link>
            </div>
        </nav>
    );
}
export default Navbar;