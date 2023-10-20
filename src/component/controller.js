import Ct from "./Ct";
import Footer from "./footer";
import Navbar from "./navbar";
import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut  } from "firebase/auth";
import { useNavigate } from 'react-router-dom';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {getDatabase, ref, onValue, update, query, } from "firebase/database";
import { auth } from './auth/auth';
import Aside from "./aside";
import swal from 'sweetalert';





const db = getDatabase();


const userId = await AsyncStorage.getItem("websqtransmission:higlin909121e")







function Controller() {
  const navigate = useNavigate();
  const [user, setUser] = useState('');
  const [americanoStatus, setAmericanoStatus] = useState();
  const [latteStatus, setLatteStatus] = useState();
  const [capStatus, setCapStatus] = useState();
  const [mokachinoStatus, setMokachinoStatus] = useState();
  const [hotChocolateStatus, setChocolateStatus] = useState();
  const [cupStatus, setCupStatus] = useState();


  useEffect(() => {

    const capUrl = query(ref(db, `data/${userId}/product/c/coffee`))
      onValue(capUrl, (snapshot) => {
          const data = snapshot.val()
          setCapStatus(data)
      });

      const americanoUrl = query(ref(db, `data/${userId}/product/a/coffee`))
      onValue(americanoUrl, (snapshot) => {
          const data = snapshot.val()
          setAmericanoStatus(data)
      });
      const latteUrl = query(ref(db, `data/${userId}/product/b/coffee`))
      onValue(latteUrl, (snapshot) => {
          const data = snapshot.val()
          setLatteStatus(data)
      });


      const mokachinoUrl = query(ref(db, `data/${userId}/product/d/coffee`))
      onValue(mokachinoUrl, (snapshot) => {
          const data = snapshot.val()
          setMokachinoStatus(data)
      });

      const chocolateUrl = query(ref(db, `data/${userId}/product/e/coffee`))
      onValue(chocolateUrl, (snapshot) => {
          const data = snapshot.val()
          setChocolateStatus(data)
      });

      const cupUrl = query(ref(db, `data/${userId}/config/lid/work`))
      onValue(cupUrl, (snapshot) => {
          const data = snapshot.val()
          setCupStatus(data)
      });
      


  }, []);





  const americanoOn = () => {
    swal({
        title: "Американо бэлтгэх гэж байгаадаа итгэлтэй байна уу?",
        icon: "warning",
        buttons: true,
        dangerMode: false,
        
      })
      .then((willDelete) => {
        if (willDelete) {
            update(ref(db, `data/${userId}/product/a`), {coffee: true}).then(() => {
                console.log("кофе бэлтгэж байна")
            });
          swal("Кофе бэлтгэж байна", {
            icon: "success",
          });
        } else {
          swal("Цуцлагдлаа");
        }
      });
    
}
const americanoOff = () => {
    update(ref(db, `data/${userId}/product/a`), {coffee: false}).then(() => {
        console.log("кофе бэлтгэж байна")
    });
}
const latteOn = () => {
    swal({
        title: "Латте бэлтгэх гэж байгаадаа итгэлтэй байна уу?",
        icon: "warning",
        buttons: true,
        dangerMode: false,
        
      })
      .then((willDelete) => {
        if (willDelete) {
            update(ref(db, `data/${userId}/product/b`), {coffee: true}).then(() => {
                console.log("кофе бэлтгэж байна")
            });
          swal("Кофе бэлтгэж байна", {
            icon: "success",
          });
        } else {
          swal("Цуцлагдлаа");
        }
      });

}
const latteOff = () => {
    update(ref(db, `data/${userId}/product/b`), {coffee: false}).then(() => {
        console.log("кофе бэлтгэж байна")
    });

}

const cappuccinoOn = () => {

    swal({
        title: "Капучино бэлтгэх гэж байгаадаа итгэлтэй байна уу?",
        icon: "warning",
        buttons: true,
        dangerMode: false,
        
      })
      .then((willDelete) => {
        if (willDelete) {
            update(ref(db, `data/${userId}/product/c`), {coffee: true}).then(() => {
                console.log("кофе бэлтгэж байна")
            });
          swal("Кофе бэлтгэж байна", {
            icon: "success",
          });
        } else {
          swal("Цуцлагдлаа");
        }
      });
}

const cappuccinoOff = () => {

    update(ref(db, `data/${userId}/product/c`), {coffee: false}).then(() => {
        console.log("кофе бэлтгэж байна")
    });
}
const mokachinoOn = () => {

    swal({
        title: "Мокачино бэлтгэх гэж байгаадаа итгэлтэй байна уу?",
        icon: "warning",
        buttons: true,
        dangerMode: false,
        
      })
      .then((willDelete) => {
        if (willDelete) {
            update(ref(db, `data/${userId}/product/d`), {coffee: true}).then(() => {
                console.log("кофе бэлтгэж байна")
            });
          swal("Кофе бэлтгэж байна", {
            icon: "success",
          });
        } else {
          swal("Цуцлагдлаа");
        }
      });
}
const mokachinoOff = () => {

    update(ref(db, `data/${userId}/product/d`), {coffee: false}).then(() => {
        console.log("кофе бэлтгэж байна")
    });
}

const hotChocolateOn = () => {
    swal({
        title: "Халуун шоколад бэлтгэх гэж байгаадаа итгэлтэй байна уу?",
        icon: "warning",
        buttons: true,
        dangerMode: false,
        
      })
      .then((willDelete) => {
        if (willDelete) {
            update(ref(db, `data/${userId}/product/e`), {coffee: true}).then(() => {
                console.log("Халуун шоколад бэлтгэж байна")
            });
          swal("Халуун шоколад бэлтгэж байна", {
            icon: "success",
          });
        } else {
          swal("Цуцлагдлаа");
        }
      });
}

const hotChocolateOff = () => {
    update(ref(db, `data/${userId}/product/e`), {coffee: false}).then(() => {
        console.log("Кофе бэлтгэж байна")
    });
}

const cupon = () => {
    swal({
        title: "Та аяга унагах гэж байгаадаа итгэлтэй байна уу?",
        icon: "warning",
        buttons: true,
        dangerMode: false,
        
      })
      .then((willDelete) => {
        if (willDelete) {
            update(ref(db, `data/${userId}/config/lid`), {work: true}).then(() => {
                console.log("on")
            });
          swal("Аяга унагаж байна.", {
            icon: "success",
          });
        } else {
          swal("Цуцлагдлаа");
        }
      });
    
}

const cupoff = () => {
    update(ref(db, `data/${userId}/config/lid`), {work: false}).then(() => {
        console.log("on")
    });
    
}

    








    return ( <>
    <div className="wrapper">
      <Navbar />
      <Aside/>
      <div className="content-wrapper">
                <div className="content-header">
                    <div className="container-fluid">
                        <div className="row mb-2">
                            <div className="col-sm-6">
                                <h1 className="m-0">Тохиргоо</h1>
                            </div>
                            <div className="col-sm-6">
                                <ol className="breadcrumb float-sm-right">
                                    <li className="breadcrumb-item active">EZ COFFEE TO GO</li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>
                <section className="content">
                    <div className="container-fluid">
                        {/* /.row */}
                        <div className="row">
                            <div className="col-12">
                                <div className="card">
                                    <div className="card-header">
                                        <h3 className="card-title">Удирдлага</h3>
                                        <br/>
                                    </div>

                                    <div className="container">
                                        <p className="text-center mt-4" style={{fontSize: "21px", color:"red"}}>Анхаар доорх товчийг дархад хаана ч байсан кофены машин ажиллах тул заавал автомат машины хажууд байх үедээ дарна уу </p>

                                    </div>
                                   


                                    <div className="row mt-4 text-center mb-4">
                                        
                                    <div className="col-lg-4 col-12">
                                            <div className="card-body">
                                                {cupStatus ? <div className="card">
                                                    <div className="card-header">
                                                    Аяга авах
                                                    </div>

                                                    <div className="card-body">
                                                        {
                                            <div className="btn btn-app bg-danger"
                                            onClick={cupoff}>
                                            <span className="badge bg-warning">on</span>
                                            <i className="fas fa-stop"></i>
                                            Цуцлах
                                        </div>  
                                        } </div>
                                                </div>: <div className="card">
                                                    <div className="card-header">
                                                    Аяга авах
                                                    </div>

                                                    <div className="card-body">
                                                        {
                                            <div className="btn btn-app bg-success"
                                            onClick={cupon}>
                                            <span className="badge bg-warning">off</span>
                                            <i className="fas fa-play"></i>
                                            Идэвхжүүлэх
                                        </div>  
                                        } </div>
                                                </div> }
                                                
                                            </div>
                                        </div>

                                        <div className="col-lg-4 col-12">
                                            <div className="card-body">
                                                {americanoStatus ? <div className="card">
                                                    <div className="card-header">
                                                    Американо бэлтгэх
                                                    </div>

                                                    <div className="card-body">
                                                        {
                                            <div className="btn btn-app bg-danger"
                                            onClick={americanoOff}>
                                            <span className="badge bg-warning">on</span>
                                            <i className="fas fa-stop"></i>
                                            Цуцлах
                                        </div>  
                                        } </div>
                                                </div>: <div className="card">
                                                    <div className="card-header">
                                                    Американо бэлтгэх
                                                    </div>

                                                    <div className="card-body">
                                                        {
                                            <div className="btn btn-app bg-success"
                                            onClick={americanoOn}>
                                            <span className="badge bg-warning">off</span>
                                            <i className="fas fa-play"></i>
                                            Идэвхжүүлэх
                                        </div>  
                                        } </div>
                                                </div> }
                                                
                                            </div>
                                        </div>

                                        <div className="col-lg-4 col-12">
                                            <div className="card-body">
                                                {latteStatus ? <div className="card">
                                                    <div className="card-header">
                                                    Латте бэлтгэх
                                                    </div>

                                                    <div className="card-body">
                                                        {
                                            <div className="btn btn-app bg-danger"
                                            onClick={latteOff}>
                                            <span className="badge bg-warning">on</span>
                                            <i className="fas fa-stop"></i>
                                            Цуцлах
                                        </div>  
                                        } </div>
                                                </div>: <div className="card">
                                                    <div className="card-header">
                                                    Латте бэлтгэх
                                                    </div>

                                                    <div className="card-body">
                                                        {
                                            <div className="btn btn-app bg-success"
                                            onClick={latteOn}>
                                            <span className="badge bg-warning">off</span>
                                            <i className="fas fa-play"></i>
                                            Идэвхжүүлэх
                                        </div>  
                                        } </div>
                                                </div> }
                                                
                                            </div>
                                        </div>

                                       

                                        <div className="col-lg-4 col-12">
                                            <div className="card-body">
                                                {mokachinoStatus ? <div className="card">
                                                    <div className="card-header">
                                                    Мокачино бэлтгэх
                                                    </div>

                                                    <div className="card-body">
                                                        {
                                            <div className="btn btn-app bg-danger"
                                            onClick={mokachinoOff}>
                                            <span className="badge bg-warning">on</span>
                                            <i className="fas fa-stop"></i>
                                            Цуцлах
                                        </div>  
                                        } </div>
                                                </div>: <div className="card">
                                                    <div className="card-header">
                                                    Мокачино бэлтгэх
                                                    </div>

                                                    <div className="card-body">
                                                        {
                                            <div className="btn btn-app bg-success"
                                            onClick={mokachinoOn}>
                                            <span className="badge bg-warning">off</span>
                                            <i className="fas fa-play"></i>
                                            Идэвхжүүлэх
                                        </div>  
                                        } </div>
                                                </div> }
                                                
                                            </div>
                                        </div>

                                        <div className="col-lg-4 col-12">
                                            <div className="card-body">
                                                {capStatus ? <div className="card">
                                                    <div className="card-header">
                                                    Капучино бэлтгэх
                                                    </div>

                                                    <div className="card-body">
                                                        {
                                            <div className="btn btn-app bg-danger"
                                            onClick={cappuccinoOff}>
                                            <span className="badge bg-warning">on</span>
                                            <i className="fas fa-stop"></i>
                                            Цуцлах
                                        </div>  
                                        } </div>
                                                </div>: <div className="card">
                                                    <div className="card-header">
                                                    Капучино бэлтгэх
                                                    </div>

                                                    <div className="card-body">
                                                        {
                                            <div className="btn btn-app bg-success"
                                            onClick={cappuccinoOn}>
                                            <span className="badge bg-warning">off</span>
                                            <i className="fas fa-play"></i>
                                            Идэвхжүүлэх
                                        </div>  
                                        } </div>
                                                </div> }
                                                
                                            </div>
                                        </div>

                                        <div className="col-lg-4 col-12">
                                            <div className="card-body">
                                                {hotChocolateStatus ? <div className="card">
                                                    <div className="card-header">
                                                    Халуун шоколад авах
                                                    </div>

                                                    <div className="card-body">
                                                        {
                                            <div className="btn btn-app bg-danger"
                                            onClick={hotChocolateOff}>
                                            <span className="badge bg-warning">on</span>
                                            <i className="fas fa-stop"></i>
                                            Цуцлах
                                        </div>  
                                        } </div>
                                                </div>: <div className="card">
                                                    <div className="card-header">
                                                    Халуун шоколад авах
                                                    </div>

                                                    <div className="card-body">
                                                        {
                                            <div className="btn btn-app bg-success"
                                            onClick={hotChocolateOn}>
                                            <span className="badge bg-warning">off</span>
                                            <i className="fas fa-play"></i>
                                            Идэвхжүүлэх
                                        </div>  
                                        } </div>
                                                </div> }
                                                
                                            </div>
                                        </div>
                                    </div>


                                </div>

                                {/* /.card */} </div>
                        </div>

                    </div>

                    {/* /.row */} </section>
            </div>
      <Footer/>
    </div>

    </> );
}

export default Controller;