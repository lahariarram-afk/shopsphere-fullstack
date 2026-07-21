import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(){
    const [formData , setFormData] =useState({
        email:"",
        password:""
    });

    const [error,setError]=useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        });
    };
    const navigate=useNavigate();
    const handleSubmit=(e) =>{
        e.preventDefault();
        if(formData.email === "" || formData.password === ""){
            setError("Please fill all fields");
            return;
        }
        setError("");
        localStorage.setItem("isLoggedIn","true");
        navigate("/");
        console.log(formData);
    };
    
    return(
        <form onSubmit={handleSubmit}>
            <label>Email</label>
            <input type="email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleChange}/>
            <label>Password</label>
            <input type="password" name="password" placeholder="Enter your password" value={formData.password} onChange={handleChange}/>
            {error && <p>{error}</p>}
            <button type="submit" >Login</button>
        </form>
    )
}
export default Login;