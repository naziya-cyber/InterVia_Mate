import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router'
import { useAuth } from "../hooks/useAuth"




const Register = () => {

    const navigate = useNavigate()
    const [username, setUsername] = useState("")
    const [email, setEmail ] = useState("")
    const [password, setPassword ] = useState("")


    const {loading, handleRegister} = useAuth();

    const handleSubmit =  async (e) => {
        e.preventDefault()
        await handleRegister({username, email, password})
        navigate("/")
    }

    if(loading){
        return (<main><h1> loading......</h1></main>)
    }


    return (
        <main>
            <div className="form-container">
                <h1> Register karo </h1>

                <form onSubmit={handleSubmit}>
                    {/* // input feild for user name */}
                    <div className="input-group">
                        <label htmlFor="username"> UserName </label>
                        <input 
                        onChange={(e) => {setUsername(e.target.value)}}
                        type="text" id="username" name='username'
                            placeholder='Enter you username' />
                    </div>

                    {/* // input feild for email */}
                    <div className="input-group">
                        <label htmlFor="email"> Email </label>
                        <input
                         onChange={(e) => {setEmail(e.target.value)}}
                         type="email" id="email" name='email'
                            placeholder='Enter email address' />
                    </div>

                    {/* // input feild for Password */}
                    <div className="input-group">
                        <label htmlFor="password"> Password</label>
                        <input 
                         onChange={(e) => {setPassword(e.target.value)}}
                        type="password" id="password" name='password'
                            placeholder='Password Please' />
                    </div>

                    <button type="submit" className="button primary-button">
                        Register
                    </button>
                </form>
                <p> Already have an account? <Link to={"/login"}>Login</Link> </p>
            </div>
        </main>

    )
}
export default Register