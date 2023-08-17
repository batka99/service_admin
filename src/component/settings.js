import Ct from "./Ct";
import Footer from "./footer";
import Navbar from "./navbar";
import React, { useState, useEffect, AsyncStorage } from 'react';
import { onAuthStateChanged, signOut  } from "firebase/auth";
import { useNavigate } from 'react-router-dom';
import { getDatabase, ref, onValue } from "firebase/database";





import { auth } from './auth/auth';
import Aside from "./aside";

function Setting() {
  const navigate = useNavigate();
  const [user, setUser] = useState('');


    








    return ( <>
    <div className="wrapper">
      <Navbar />
      <Aside/>
      <Ct/>
      <Footer/>
    </div>

    </> );
}

export default Setting;