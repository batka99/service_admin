import Content from "./content";
import Footer from "./footer";
import Navbar from "./navbar";
import React, { useState, useEffect, AsyncStorage } from 'react';
import { onAuthStateChanged, signOut  } from "firebase/auth";
import { useNavigate } from 'react-router-dom';
import { getDatabase, ref, onValue } from "firebase/database";





import { auth } from './auth/auth';
import Aside from "./aside";

function Home() {
  const navigate = useNavigate();
  const [user, setUser] = useState('');


    








  useEffect(()=>{
    onAuthStateChanged(auth, (user) => {
        if (user) {
          // User is signed in, see docs for a list of available properties
          // https://firebase.google.com/docs/reference/js/firebase.User
          const uid = user.uid;
          setUser(uid)
          // ...
          console.log("uid", uid)
          
        } else {
          // User is signed out
          // ...
  
        }
      });

      
     
}, [])
    return ( <>
    <div className="wrapper">
      <Navbar />
      <Aside/>
      <Content user={user}/>
      <Footer/>
    </div>

    </> );
}

export default Home;