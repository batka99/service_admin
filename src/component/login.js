import React, {useState} from 'react';
import {  signInWithEmailAndPassword   } from 'firebase/auth';
import { auth } from '../component/auth/auth';
import { NavLink, useNavigate } from 'react-router-dom'
import { Button } from 'bootstrap';
import logo from '../images/logo.png';

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(false);



    const onLogin = (e) => {
        e.preventDefault();
        signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // Signed in
            const user = userCredential.user;
            navigate("/home")
        })
        .catch((error) => {
            
            const errorCode = error.code;
            const errorMessage = error.message;
            console.log(errorCode, errorMessage)
            setEmail("")
            setPassword("")
            setError(errorCode)
            
            
        });
       
    }
    


    return ( 
    <>
    <body className="hold-transition login-page">
<div className="login-box col-md-12">
  <div className="login-logo mt-4">
    <h5 href="#"><b>EZ coffee</b></h5>
    
  </div>
  <div className="card">
    <div className="card-body login-card-body" style={{textAlign:"center"}}>
    <img src={logo} alt="Logo" width={45} height={50}  className='mb-4' />
        <div className="input-group mb-3">
          <input 
          type="email" 
          className="form-control" 
          placeholder="е-майл"
          required
          onChange={(e)=>{
            setError("")
            setEmail(e.target.value)
        
        }} 
          />
          <div className="input-group-append">
            <div className="input-group-text">
              <span className="fas fa-envelope" />
            </div>
          </div>
        </div>
        <div className="input-group mb-3">
          <input 
          type="password" 
          className="form-control" 
          placeholder="Нууц үг"
          onChange={(e)=>{
            setError("")
            setPassword(e.target.value)
          }} />
          <div className="input-group-append">
            <div className="input-group-text">
              <span className="fas fa-lock" />
            </div>
          </div>
        </div>
        {error? <p style={{color:"red"}}>Нэвтрэх нэр эсвэл нууц үг буруу</p> : ""}
        <div className="row">
          <div className="col-8">
            <div className="icheck-primary">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">
                Сануулах
              </label>
            </div>
          </div>
          <div className="col-4">
            <button onClick={onLogin} className="btn mb-4" style={{backgroundColor:"#ADFF2F"}}>Нэвтрэх</button>
          </div>
        </div>
    </div>

  </div>
</div>
</body>
    </> );
}

export default Login;