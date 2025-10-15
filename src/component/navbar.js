import { onAuthStateChanged, signOut  } from "firebase/auth";
import { auth } from './auth/auth';

import { NavLink, useNavigate, Link } from 'react-router-dom'

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from '../component/context/context';



function Navbar(props) {
    const navigate = useNavigate();
      const { logout } = useAuth();
    

    const handleLogout = () => {               
        signOut(auth).then(() => {
        // Sign-out successful.
        AsyncStorage.removeItem("websqtransmission:higlin909121e")

            navigate("/");
            console.log("Signed out successfully")
        }).catch((error) => {
        // An error happened.
        });
    }




    return ( 
        <>
        {/* Navbar */}
        <nav className="main-header navbar navbar-expand navbar-white navbar-light">
        {/* Left navbar links */}
        <ul className="navbar-nav">
            <li className="nav-item">
            <Link className="nav-link" data-widget="pushmenu" href="" role="button"><i className="fas fa-bars" /></Link>
            </li>
            <li className="nav-item d-none d-sm-inline-block">
            </li>
            <li className="nav-item d-none d-sm-inline-block">
            </li>
        </ul>
        {/* Right navbar links */}
        <ul className="navbar-nav ml-auto">
            {/* Navbar Search */}

            {/* Messages Dropdown Menu */}
           
            {/* Notifications Dropdown Menu */}
            <li className="nav-item">
            
            <a onClick={logout} className="nav-link" data-widget="control-sidebar" data-controlsidebar-slide="true" href="" role="button">
            <p>Гарах</p>
            </a>
            </li>

            <li className="nav-item">
            <Link className="nav-link" data-widget="control-sidebar" data-controlsidebar-slide="true" href="" role="button">
            <i onClick={handleLogout} className="fas fa-arrow-right"></i>
            </Link>
            </li>
        </ul>
        </nav>
        </>
     );
}

export default Navbar;