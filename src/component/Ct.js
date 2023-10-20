import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import mn from 'date-fns/locale/mn';
import React, {useState, useEffect} from 'react';
import { auth } from './auth/auth';
import swal from 'sweetalert';
import {
    getDatabase,
    ref,
    onValue,
    update,

    query,

} from "firebase/database";
import axios from "axios";
import AsyncStorage from '@react-native-async-storage/async-storage';
const db = getDatabase();

const userId = await AsyncStorage.getItem("websqtransmission:higlin909121e")
// const userId = auth.currentUser.uid




function Cs() {
    const [data, setData] = useState();
    const [mixer1, setMixer1] = useState();
    const [mixer2, setMixer2] = useState();
    const [status, setStatus] = useState();
    const [service, setService] = useState();
    const [test, setTest] = useState();
    const [reboot, setReboot] = useState();
    const [checkApp, setCheckApp] = useState();
    const [water, setWater] = useState();


    const onMixer1 = () => {
        update(ref(db, `data/${userId}/config/clean`), {mixer1: true}).then(() => {
            console.log("on")
        });
    }
    const offMixer1 = () => {
        update(ref(db, `data/${userId}/config/clean`), {mixer1: false}).then(() => {
            console.log("off")
        });
    }
    const onMixer2 = () => {
        update(ref(db, `data/${userId}/config/clean`), {mixer2: true}).then(() => {
            console.log("on")
        });
    }
    const offMixer2 = () => {
        update(ref(db, `data/${userId}/config/clean`), {mixer2: false}).then(() => {
            console.log("off")
        });
    }
    const onService = () => {
        update(ref(db, `data/${userId}/config`), {service: "service"}).then(() => {
            console.log("on")
        });
    }
    const offService = () => {
        update(ref(db, `data/${userId}/config`), {service: "normal"}).then(() => {
            console.log("off")
        });
    }

    const checkVending = () => {
        update(ref(db, `data/${userId}/config`), {test: true }).then(() => {
            console.log("off")
        });
    }
    const rebootApp = () => {


        swal({
            title: "Та дэлгэцийг унтрааж RESTART хийхдээ итгэлтэй байна уу?",
            icon: "warning",
            buttons: true,
            dangerMode: false,
            
          })
          .then((willDelete) => {
            if (willDelete) {
                update(ref(db, `data/${userId}/config`), {rebootApp: true }).then(() => {
                    console.log("off")
                });
              swal("Дэлгэцийг RESTART хийж байна", {
                icon: "success",
              });
            } else {
              swal("Цуцлагдлаа");
            }
          });




        
    }
    const chekAppVending = () => {
        update(ref(db, `data/${userId}/config`), {check: true }).then(() => {
            console.log("off")
        });
    }


    useEffect(() => {
      console.log(auth)
      console.log("up shuu")

        const mixer1Url = query(ref(db, `data/${userId}/config/clean/mixer1`))
        onValue(mixer1Url, (snapshot) => {
            const data = snapshot.val()
            setMixer1(data)
        });
        const mixer2Url = query(ref(db, `data/${userId}/config/clean/mixer2`))
        onValue(mixer2Url, (snapshot) => {
            const data = snapshot.val()
            setMixer2(data)
        });

        const statusUrl = query(ref(db, `data/${userId}/config/status`))
        onValue(statusUrl, (snapshot) => {
            const data = snapshot.val()
            setStatus(data)
        });
        const testUrl = query(ref(db, `data/${userId}/config/test`))
        onValue(testUrl, (snapshot) => {
            const data = snapshot.val()
            setTest(data)
        });
        const rebootAppUrl = query(ref(db, `data/${userId}/config/rebootApp`))
        onValue(rebootAppUrl, (snapshot) => {
            const data = snapshot.val()
            setReboot(data)
        });
        const checkAppUrl = query(ref(db, `data/${userId}/config/check`))
        onValue(checkAppUrl, (snapshot) => {
            const data = snapshot.val()
            setCheckApp(data)
        });
        const serviceUrl = query(ref(db, `data/${userId}/config/service`))
        onValue(serviceUrl, (snapshot) => {
            const data = snapshot.val()
            if(data == "normal"){
                setService(false)
            
            }
            else if(data == "water"){
                setService(true)
            }
            
            else{
                setService(true)
            }
        });


    }, []);


    return (
        <>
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
                                        <h3 className="card-title">Мэдээлэл</h3>
                                    </div>
                                    <div className="card-body">
                                        <table className="table table-bordered">
                                            <thead>
                                                <tr>
                                                    <th scope="col">#</th>
                                              
                                                    <th scope="col">Зориулалт</th>
                                                    <th scope="col">Удирдлага </th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <th scope="row">1</th>
                                                
                                                    <td>Кофены автомат машины төлөв шалгах <p className="text-red">/товчийг дарсны дараа хэсэг хугацааны дараа буцаад хэвийн төлөвт шилжихгүй бол таны машинд ямар нэгэн алдаа гарсан эсвэл унтарсан гэсэн үг. /</p></td>
                                                    <td> 
                                                        <div className="row">
                                                            
                                                            { test ? <div className="btn btn-app bg-danger">
                                                        <span className="badge bg-warning">Хэвийн бус</span>
                                                        <i className="nav-icon far fa-circle text-warning"></i>
                                                        Deactive
                                                    </div>  : <div onClick={checkVending} className="btn btn-app bg-success">
                                                            <span className="badge bg-teal">Хэвийн</span>
                                                            <i className="nav-icon far fa-circle text-white"></i>
                                                            Active
                                                        </div>
                                                        }
                                                
                                                        </div>
                                                        
                                                        
                                                     </td>
                                                </tr>
                                                <tr>
                                                    <th scope="row">2</th>
                                                
                                                    <td>Программын ажиллагаа шалгах <p className="text-red">/товчийг дарсны дараа хэсэг хугацааны дараа буцаад хэвийн төлөвт шилжихгүй бол таны программд ямар нэгэн алдаа гарсан эсвэл программ гарсан гэсэн үг /</p></td>
                                                    <td> 
                                                        <div className="row">
                                                            { checkApp ? <div className="btn btn-app bg-danger">
                                                        <span className="badge bg-warning">Хэвийн бус</span>
                                                        <i className="nav-icon far fa-circle text-warning"></i>
                                                        Deactive
                                                    </div>  : <div onClick={chekAppVending} className="btn btn-app bg-success">
                                                            <span className="badge bg-teal">Хэвийн</span>
                                                            <i className="nav-icon far fa-circle text-white"></i>
                                                            Active
                                                        </div>
                                                        }
                                                
                                                        </div>
                                                        
                                                        
                                                     </td>
                                                </tr>
                                                <tr>
                                                    <th scope="row">3</th>
                                             
                                                    <td>Дэлгэцийг унтрааж RESTART хийх <p className="text-red">/дэлгэцийг унтрааж программыг дахин эхлүүлнэ. /</p></td>
                                                    <td> 
                                                        <div className="row">
                                                            
                                                            { reboot ? <div className="btn btn-app bg-danger">
                                                        <span className="badge bg-warning">Хэвийн бус</span>
                                                        <i className="nav-icon far fa-circle text-warning"></i>
                                                        Deactive
                                                    </div>  : <div onClick={rebootApp} className="btn btn-app bg-success">
                                                            <span className="badge bg-teal">Хэвийн</span>
                                                            <i className="nav-icon far fa-circle text-white"></i>
                                                            Active
                                                        </div>
                                                        }
                                                
                                                        </div>
                                                        
                                                        
                                                     </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                    <div className="card-header">
                                        <h3 className="card-title">Тохиргоо</h3>
                                        <br/>
                                    </div>


                                    <div className="row mt-4 text-center mb-4">
                                        <div className="col-lg-4 col-12">
                                            <div className="card-body">
                                                <div className="card">
                                                    <div className="card-header">
                                                        Миксер-1 цэвэрлэх товч
                                                    </div>

                                                    <div className="card-body">
                                                        <p className="card-text">Цэвэрлэгээ хийх үед миксер цэвэрлэх зорилгоор ажиллуулна.</p>
                                                        {
                                                        mixer1 ? <>
                                                            <div onClick={offMixer1}
                                                                className="btn btn-app bg-danger">
                                                                <span className="badge bg-teal p-2">on</span>
                                                                <i className="fas fa-stop"></i>
                                                                Холигч 1
                                                            </div>
                                                        </> : <>
                                                            <div onClick={onMixer1}
                                                                className="btn btn-app bg-success">
                                                                <span className="badge bg-warning p-2">off</span>
                                                                <i className="fas fa-play"></i>
                                                                Холигч 1
                                                            </div>
                                                        </>
                                                    } </div>
                                                </div>
                                            </div>


                                        </div>
                                        <div className="col-lg-4 col-12">
                                            <div className="card-body">
                                                <div className="card">
                                                    <div className="card-header">
                                                        Миксер-2 цэвэрлэх товч
                                                    </div>

                                                    <div className="card-body">
                                                        <p className="card-text">Цэвэрлэгээ хийх үед миксер цэвэрлэх зорилгоор ажиллуулна.</p>
                                                        {
                                                        mixer2 ? <>
                                                            <div onClick={offMixer2}
                                                                className="btn btn-app bg-danger">
                                                                <span className="badge bg-teal p-2">on</span>
                                                                <i className="fas fa-stop"></i>
                                                                Холигч 2
                                                            </div>
                                                        </> : <>
                                                            <div onClick={onMixer2}
                                                                className="btn btn-app bg-success">
                                                                <span className="badge bg-warning p-2">off</span>
                                                                <i className="fas fa-play"></i>
                                                                Холигч 2
                                                            </div>
                                                        </>
                                                    } </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-4 col-12">
                                            <div className="card-body">
                                                <div className="card">
                                                    <div className="card-header">
                                                        Дэлгэцийг идэвхгүй төлөвт шилжүүлэх товч
                                                    </div>

                                                    <div className="card-body">
                                                        <p className="card-text">Ус сольсны дараа автомат машиныг хэвийн төлөвт шилжүүлэх болон автомат машиныг идэвхгүй болгох шаардлагатай үед ашиглана.</p>
                                                        {
                                            service ? <div className="btn btn-app bg-danger"
                                            onClick={offService}>
                                            {water? <span className="badge bg-warning">Ус дууссан</span> : <span className="badge bg-warning">Засварын</span>}
                                            <i className="nav-icon far fa-circle text-warning"></i>
                                            Засварын
                                        </div> : <div className="btn btn-app bg-success"
                                            onClick={onService}>
                                            <span className="badge bg-teal">Хэвийн</span>
                                            <i className="nav-icon far fa-circle text-white"></i>
                                            Хэвийн
                                        </div>  
                                        } </div>
                                                </div>
                                            </div>
                                        </div>

                                       
                                     
                                    </div>


                                </div>

                                {/* /.card */} </div>
                        </div>

                    </div>

                    {/* /.row */} </section>
            </div>
        </>
    );
}

export default Cs;
