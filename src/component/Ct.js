import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import mn from "date-fns/locale/mn";
import React, { useState, useEffect } from "react";
import { auth } from "./auth/auth";
import swal from "sweetalert";
import { getDoc, doc, orderBy } from "firebase/firestore";
import { getDatabase, ref, onValue, update, query } from "firebase/database";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import dbFirestore from "../component/auth/auth";
import { useAuth } from '../component/context/context';
import { onAuthStateChanged, getAuth  } from "firebase/auth";
import { useNavigate } from 'react-router-dom';


const db = getDatabase();


// const userId = auth.currentUser.uid
const branchTitle = await AsyncStorage.getItem("branchTitle");
const branchNumber = await AsyncStorage.getItem("branchNumber");;

function Cs() {
  const [data, setData] = useState();
  const [lift, setLift] = useState();
  const [mixer2, setMixer2] = useState();
  const [status, setStatus] = useState();
  const [service, setService] = useState();
  const [test, setTest] = useState();
  const [reboot, setReboot] = useState();
  const [checkApp, setCheckApp] = useState();
  const [water, setWater] = useState();
  const [loading, setLoading] = useState(false);

  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const auth = getAuth();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const userId = user;

  useEffect(() => {
    // Get the Firebase Auth instance
    const auth = getAuth();
    
    // Set up the listener to check for changes in authentication state
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // If the user is authenticated, store their data in the state
        if(user.uid == "dpnQPGXw8udz0rwA8lUIFQ83mYp1"){
          setUser("UDLUzchfSsVAAcl5ERXeaSmDy2o1"); 
        }else{
          setUser(user.uid); 
        }
        setLoading(false);
      } else {
        // If the user is not authenticated, navigate to the login page
        setUser(null);
        setLoading(false);
        navigate('/login'); // Redirect to login page
      }
    });

    // Clean up the subscription when the component unmounts
    return () => unsubscribe();
  }, [navigate]);

 



  
  

  const onLift = () => {
    update(ref(db, `data/${userId}${branchNumber}/config`), {
      lift: true,
    }).then(() => {
      console.log("on");
    });
  };
  const offLift = () => {
    update(ref(db, `data/${userId}${branchNumber}/config`), {
      lift: false,
    }).then(() => {
      console.log("off");
    });
  };
  // const onMixer2 = () => {
  //     update(ref(db, `data/${userId}${branchNumber}/config/clean`), {mixer2: true}).then(() => {
  //         console.log("on")
  //     });
  // }
  // const offMixer2 = () => {
  //     update(ref(db, `data/${userId}${branchNumber}/config/clean`), {mixer2: false}).then(() => {
  //         console.log("off")
  //     });
  // }
  const onService = () => {
    update(ref(db, `data/${userId}${branchNumber}/config`), {
      status: true,
    }).then(() => {
      console.log("on");
    });
  };
  const offService = () => {
    update(ref(db, `data/${userId}${branchNumber}/config`), {
      status: false,
    }).then(() => {
      console.log("off");
    });
  };

  const checkVending = () => {
    update(ref(db, `data/${userId}${branchNumber}/config`), {
      test: true,
    }).then(() => {
      console.log("off");
    });
  };
  const rebootApp = () => {
    swal({
      title: "Та дэлгэцийг унтрааж RESTART хийхдээ итгэлтэй байна уу?",
      icon: "warning",
      buttons: true,
      dangerMode: false,
    }).then((willDelete) => {
      if (willDelete) {
        update(ref(db, `data/${userId}${branchNumber}/config`), {
          rebootApp: true,
        }).then(() => {
          console.log("off");
        });
        swal("Дэлгэцийг RESTART хийж байна", {
          icon: "success",
        });
      } else {
        swal("Цуцлагдлаа");
      }
    });
  };
  const chekAppVending = () => {
    update(ref(db, `data/${userId}${branchNumber}/config`), {
      check: true,
    }).then(() => {
      console.log("off");
    });
  };

  useEffect(() => {
    const liftUrl = query(ref(db, `data/${userId}${branchNumber}/config/lift`));
    onValue(liftUrl, (snapshot) => {
      const data = snapshot.val();
      setLift(data);
    });
    const mixer2Url = query(
      ref(db, `data/${userId}${branchNumber}/config/clean/mixer2`)
    );
    onValue(mixer2Url, (snapshot) => {
      const data = snapshot.val();
      setMixer2(data);
    });

    const statusUrl = query(
      ref(db, `data/${userId}${branchNumber}/config/status`)
    );
    onValue(statusUrl, (snapshot) => {
      const data = snapshot.val();
      setStatus(data);
    });
    const testUrl = query(ref(db, `data/${userId}${branchNumber}/config/test`));
    onValue(testUrl, (snapshot) => {
      const data = snapshot.val();
      setTest(data);
    });
    const rebootAppUrl = query(
      ref(db, `data/${userId}${branchNumber}/config/rebootApp`)
    );
    onValue(rebootAppUrl, (snapshot) => {
      const data = snapshot.val();
      setReboot(data);
    });
    const checkAppUrl = query(
      ref(db, `data/${userId}${branchNumber}/config/check`)
    );
    onValue(checkAppUrl, (snapshot) => {
      const data = snapshot.val();
      setCheckApp(data);
    });
    const serviceUrl = query(
      ref(db, `data/${userId}${branchNumber}/config/status`)
    );
    onValue(serviceUrl, (snapshot) => {
      const data = snapshot.val();
      if (data == false) {
        setService(false);
      } else if (data == true) {
        setService(true);
      } else {
        setService(true);
      }
    });

  }, [userId]);

  return (
    <>
      <div className="content-wrapper">
        <div className="content-header">
          <div className="container-fluid">
            <div className="row mb-2">
              <div className="col-sm-6">
                <h1 className="m-0">{branchTitle}</h1>
              </div>
              <div className="col-sm-6">
                <ol className="breadcrumb float-sm-right">
                  <li className="breadcrumb-item active">ENJOY {branchNumber} </li>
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
                    <h3 className="card-title">Тохиргоо</h3>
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

                          <td>
                            Кофены автомат машины төлөв шалгах{" "}
                            <p className="text-red">
                              /товчийг дарсны дараа хэсэг хугацааны дараа буцаад
                              хэвийн төлөвт шилжихгүй бол таны машинд ямар нэгэн
                              алдаа гарсан эсвэл унтарсан гэсэн үг. /
                            </p>
                          </td>
                          <td>
                            <div className="row">
                              {test ? (
                                <div className="btn btn-app bg-danger">
                                  <span className="badge bg-warning">
                                    Хэвийн бус
                                  </span>
                                  <i className="nav-icon far fa-circle text-warning"></i>
                                  Deactive
                                </div>
                              ) : (
                                <div
                                  onClick={checkVending}
                                  className="btn btn-app bg-success"
                                >
                                  <span className="badge bg-teal">Хэвийн</span>
                                  <i className="nav-icon far fa-circle text-white"></i>
                                  Active
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <th scope="row">2</th>

                          <td>
                            Программын ажиллагаа шалгах{" "}
                            <p className="text-red">
                              /товчийг дарсны дараа хэсэг хугацааны дараа буцаад
                              хэвийн төлөвт шилжихгүй бол таны программд ямар
                              нэгэн алдаа гарсан эсвэл программ гарсан гэсэн үг
                              /
                            </p>
                          </td>
                          <td>
                            <div className="row">
                              {checkApp ? (
                                <div className="btn btn-app bg-danger">
                                  <span className="badge bg-warning">
                                    Хэвийн бус
                                  </span>
                                  <i className="nav-icon far fa-circle text-warning"></i>
                                  Deactive
                                </div>
                              ) : (
                                <div
                                  onClick={chekAppVending}
                                  className="btn btn-app bg-success"
                                >
                                  <span className="badge bg-teal">Хэвийн</span>
                                  <i className="nav-icon far fa-circle text-white"></i>
                                  Active
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <th scope="row">3</th>

                          <td>
                            Дэлгэцийг унтрааж RESTART хийх{" "}
                            <p className="text-red">
                              /дэлгэцийг унтрааж программыг дахин эхлүүлнэ. /
                            </p>
                          </td>
                          <td>
                            <div className="row">
                              {reboot ? (
                                <div className="btn btn-app bg-danger">
                                  <span className="badge bg-warning">
                                    Хэвийн бус
                                  </span>
                                  <i className="nav-icon far fa-circle text-warning"></i>
                                  Deactive
                                </div>
                              ) : (
                                <div
                                  onClick={rebootApp}
                                  className="btn btn-app bg-success"
                                >
                                  <span className="badge bg-teal">Хэвийн</span>
                                  <i className="nav-icon far fa-circle text-white"></i>
                                  Active
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="card-header">
                    <h3 className="card-title">Тохиргоо</h3>
                    <br />
                  </div>

                  <div className="row mt-4 text-center mb-4">
                    <div className="col-lg-6 col-12">
                      <div className="card-body">
                        <div className="card">
                          <div className="card-header">Дан лифт ажиллуулах</div>

                          <div className="card-body">
                            <p className="card-text">Хаалга нээх</p>
                            {lift ? (
                              <>
                                <div
                                  onClick={offLift}
                                  className="btn btn-app bg-danger"
                                >
                                  <span className="badge bg-teal p-2">on</span>
                                  <i className="fas fa-stop"></i>
                                  Хаалга
                                </div>
                              </>
                            ) : (
                              <>
                                <div
                                  onClick={onLift}
                                  className="btn btn-app bg-success"
                                >
                                  <span className="badge bg-warning p-2">
                                    off
                                  </span>
                                  <i className="fas fa-play"></i>
                                  Хаалга
                                </div>
                              </>
                            )}{" "}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="col-lg-6 col-12">
                      <div className="card-body">
                        <div className="card">
                          <div className="card-header">
                            Дэлгэцийг идэвхгүй төлөвт шилжүүлэх товч
                          </div>

                          <div className="card-body">
                            <p className="card-text">Идэвхгүй төлөв</p>
                            {service ? (
                              <div
                                className="btn btn-app bg-danger"
                                onClick={offService}
                              >
                                {water ? (
                                  <span className="badge bg-warning">
                                    Ус дууссан
                                  </span>
                                ) : (
                                  <span className="badge bg-warning">
                                    Засварын
                                  </span>
                                )}
                                <i className="nav-icon far fa-circle text-warning"></i>
                                Засварын
                              </div>
                            ) : (
                              <div
                                className="btn btn-app bg-success"
                                onClick={onService}
                              >
                                <span className="badge bg-teal">Хэвийн</span>
                                <i className="nav-icon far fa-circle text-white"></i>
                                Хэвийн
                              </div>
                            )}{" "}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
                {/* /.card */}{" "}
              </div>
            </div>
          </div>
          {/* /.row */}{" "}
        </section>
      </div>
    </>
  );
}

export default Cs;
