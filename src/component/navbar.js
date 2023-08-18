import { onAuthStateChanged, signOut  } from "firebase/auth";
import { auth } from './auth/auth';

import { NavLink, useNavigate, Link } from 'react-router-dom'




function Navbar(props) {
    const navigate = useNavigate();

    const handleLogout = () => {               
        signOut(auth).then(() => {
        // Sign-out successful.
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
            <li className="nav-item dropdown">
            <Link className="nav-link" data-toggle="dropdown" href="">
                <i className="far fa-comments" />
                {/* <span className="badge badge-danger navbar-badge">3</span> */}
            </Link>
            <div className="dropdown-menu dropdown-menu-lg dropdown-menu-right">
                <Link href="" className="dropdown-item">
                {/* Message Start */}
                <div className="media">
                    <img src="dist/img/user1-128x128.jpg" alt="User Avatar" className="img-size-50 mr-3 img-circle" />
                    <div className="media-body">
                    <h3 className="dropdown-item-title">
                        EZ coffee admin
                        <span className="float-right text-sm text-danger"><i className="fas fa-star" /></span>
                    </h3>
                    <p className="text-sm">Ez Franchise-д тавтай морил</p>
                    {/* <p className="text-sm text-muted"><i className="far fa-clock mr-1" /> 4 Hours Ago</p> */}
                    </div>
                </div>
                {/* Message End */}
                </Link>
                <div className="dropdown-divider" />

                {/* <div className="dropdown-divider" />
                <a href="" className="dropdown-item dropdown-footer">See All Messages</a> */}
            </div>
            </li>
            {/* Notifications Dropdown Menu */}

            <li className="nav-item">
            <Link className="nav-link" data-widget="control-sidebar" data-controlsidebar-slide="true" href="" role="button">
            <i class="fa-solid fa-right-from-bracket"></i>
                <Link onClick={handleLogout}>Гарах</Link>
            </Link>
            </li>
        </ul>
        </nav>
        </>
     );
}

export default Navbar;