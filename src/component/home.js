import Content from "./content";
import Footer from "./footer";
import Navbar from "./navbar";
import React, { useState, useEffect } from 'react';
import { onAuthStateChanged,  } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { auth } from './auth/auth';
import Aside from "./aside";



function Home() {
  const [users, setUsers] = useState('');


  useEffect(()=>{

    


    onAuthStateChanged(auth, (user) => {
        if (user) {
          // User is signed in, see docs for a list of available properties
          // https://firebase.google.com/docs/reference/js/firebase.User
          const uid = user.uid;
          AsyncStorage.setItem("websqtransmission:higlin909121e" , uid)
          setUsers(uid)
          // ...
          console.log("uid from this ", uid)

        //   const refName = query(ref(db, `data/${uid}/update`))
        // onValue(refName, (snapshot) => {
        //   const data = snapshot.val()
        //   console.log(data)
        //   if(data===false){
        //     setUpdate(false)
        //   }
        //   else{
        //     setUpdate(true)

        //   }
        // });
          
        } else {
          // User is signed out
          // ...
  
        }
      });



      



      

      
     
}, [])
    return ( <>
    <div className="wrapper">
      <Navbar test={users} />
      <Aside/>
      <Content test={users} />    
      <Footer/>
    </div>

    </> );
}

export default Home;