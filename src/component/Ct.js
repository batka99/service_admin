import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import mn from 'date-fns/locale/mn';
import React, {useState, useEffect} from 'react';
import { auth } from './auth/auth';
import {
    getDatabase,
    ref,
    onValue,
    update,
    orderByChild,
    equalTo,
    query,
    push,
    child,
    where,
    startAt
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
        update(ref(db, `data/${userId}/config`), {service: true}).then(() => {
            console.log("on")
        });
    }
    const offService = () => {
        update(ref(db, `data/${userId}/config`), {service: false}).then(() => {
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
        const serviceUrl = query(ref(db, `data/${userId}/config/service`))
        onValue(serviceUrl, (snapshot) => {
            const data = snapshot.val()
            setService(data)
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
                                        <table class="table table-bordered">
                                            <thead>
                                                <tr>
                                                    <th scope="col">#</th>
                                                    <th scope="col">Код</th>
                                                    <th scope="col">Төрөл</th>
                                                    <th scope="col">Төлөв</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <th scope="row">1</th>
                                                    <td>23EZ/01</td>
                                                    <td>Кофены автомат машин</td>
                                                    <td> {
                                                        status ? <div class="btn btn-app bg-success">
                                                            <span class="badge bg-teal">Хэвийн</span>
                                                            <i class="nav-icon far fa-circle text-white"></i>
                                                            Active
                                                        </div> : <div class="btn btn-app bg-danger">
                                                            <span class="badge bg-warning">Хэвийн бус</span>
                                                            <i class="nav-icon far fa-circle text-warning"></i>
                                                            Deactive
                                                        </div>
                                                    } </td>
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
                                                                class="btn btn-app bg-danger">
                                                                <span class="badge bg-teal p-2">on</span>
                                                                <i class="fas fa-stop"></i>
                                                                Холигч 1
                                                            </div>
                                                        </> : <>
                                                            <div onClick={onMixer1}
                                                                class="btn btn-app bg-success">
                                                                <span class="badge bg-warning p-2">off</span>
                                                                <i class="fas fa-play"></i>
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
                                                                class="btn btn-app bg-danger">
                                                                <span class="badge bg-teal p-2">on</span>
                                                                <i class="fas fa-stop"></i>
                                                                Холигч 2
                                                            </div>
                                                        </> : <>
                                                            <div onClick={onMixer2}
                                                                class="btn btn-app bg-success">
                                                                <span class="badge bg-warning p-2">off</span>
                                                                <i class="fas fa-play"></i>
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
                                                        <p className="card-text">Засвар үйлчилгээ хийх болон автомат машиныг идэвхгүй болгох шаардлагатай үед ашиглана.</p>
                                                        {
                                            service ? <div class="btn btn-app bg-success"
                                                onClick={offService}>
                                                <span class="badge bg-teal">Хэвийн</span>
                                                <i class="nav-icon far fa-circle text-white"></i>
                                                Active
                                            </div> : <div class="btn btn-app bg-danger"
                                                onClick={onService}>
                                                <span class="badge bg-warning">Засварын</span>
                                                <i class="nav-icon far fa-circle text-warning"></i>
                                                Deactive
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
