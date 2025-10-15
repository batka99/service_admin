import Content from "./content";
import Footer from "./footer";
import Navbar from "./navbar";
import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, getAuth  } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { auth } from './auth/auth';
import Aside from "./aside";
import { useAuth } from '../component/context/context';
import { useNavigate } from 'react-router-dom';




function Home() {
  const [loading, setLoading] = useState(true); 
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const auth = getAuth();
  const { logout } = useAuth();
  const navigate = useNavigate();

  // onAuthStateChanged(auth, (user) => {
  //   if (user) {
  //     const uid = user.uid;
  //     if(user.uid == "dpnQPGXw8udz0rwA8lUIFQ83mYp1"){
  //       AsyncStorage.setItem("websqtransmission:higlin909121e" , "UDLUzchfSsVAAcl5ERXeaSmDy2o1")
  //       AsyncStorage.setItem("worker" , "true")
  //       setUsers(uid)
   

  //     }else{
  //       AsyncStorage.setItem("websqtransmission:higlin909121e" , uid)
  //       setUsers(uid)
  //       AsyncStorage.setItem("worker" , "false")
  //     }


  useEffect(() => {
    setLoading(true);
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsAuthenticated(true); 
        setUser(user); 
      } else {
        setIsAuthenticated(false);
        setUser(null); 
        navigate('/'); 
      }
    });
    setLoading(false);

    return () => unsubscribe();
    
  }, [auth, navigate]);



    return ( <>
    <div className="wrapper">
      <Navbar />
      <Aside/>
      <Content/>    
      <Footer/>
    </div>

    </> );
}

export default Home;