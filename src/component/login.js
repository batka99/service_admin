import React, {useState} from 'react';
import {signInWithEmailAndPassword} from 'firebase/auth';
import {auth} from '../component/auth/auth';
import { useNavigate} from 'react-router-dom'
import logo from '../images/logodark.png';

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(false);


    const onLogin = (e) => {
        e.preventDefault();
        signInWithEmailAndPassword(auth, email, password).then((userCredential) => { // Signed in
            navigate("/home")
        }).catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            console.log(errorCode, errorMessage)
            setError(errorCode)
        });

    }
    return (
        <>
            <div className="hold-transition login-page">
                <div className="login-box col-md-12 ">
                  <div className='col d-flex justify-content-center'>
                    <div className="card mt-4" style={{borderRadius: "20px"}}>
                        <div className="card-body br-4"
                            style={
                                {textAlign: "center"}
                        }>
                            <img src={logo}
                                alt="Logo"
                                width={200}
                                height={80}
                                className='mb-4 mt-4'/>
                            <form>
                            <div className="input-group mb-3">
                                <input type="email" className="form-control" placeholder="Email" required
                                    onChange={
                                        (e) => {
                                            setEmail(e.target.value)
                                        }
                                    }/>
                                <div className="input-group-append">
                                    <div className="input-group-text">
                                        <span className="fas fa-envelope"/>
                                    </div>
                                </div>
                            </div>
                            <div className="input-group mb-3">
                                <input type="password" className="form-control" placeholder="Password"
                                    onChange={
                                        (e) => {
                                            setPassword(e.target.value)
                                        }
                                    }/>
                                <div className="input-group-append">
                                    <div className="input-group-text">
                                        <span className="fas fa-lock"/>
                                    </div>
                                </div>
                            </div>
                            <div className="col-12">
                                    <button type='submit' onClick={onLogin}
                                        className="btn mb-4 border border-dark"
                                        style={
                                            {backgroundColor: "red", color:"white"}
                                    }>Нэвтрэх</button>
                                </div>
                            </form>
                            {
                            error ? <p style={
                                {color: "red"}
                            }>Нэвтрэх нэр эсвэл нууц үг буруу</p> : ""
                        }
                            <div className="row">
                                {/* <div className="col-8">
                                    <div className="icheck-primary">
                                        <input type="checkbox" id="remember"/>
                                        <label htmlFor="remember">
                                            Сануулах
                                        </label>
                                    </div>
                                </div> */}
                              
                            </div>
                        </div>

                    </div>
                    

                  </div>
                 
                    
                </div>
            </div>

        </>
    );
}

export default Login;
