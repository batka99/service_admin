import Ct from "./Ct";
import Footer from "./footer";
import Navbar from "./navbar";
import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut, getAuth  } from "firebase/auth";
import { useNavigate } from 'react-router-dom';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getDoc, doc, orderBy, getDocs, collection,getFirestore  } from "firebase/firestore";
import {getDatabase, ref, onValue, update, query, } from "firebase/database";
import { auth } from './auth/auth';
import Aside from "./aside";
import swal from 'sweetalert';






// const db = getDatabase();
const db = getFirestore(); 

const branchNumber = await AsyncStorage.getItem('branchNumber',);
const branchTitle = await AsyncStorage.getItem("branchTitle")






function Controller() {
  const navigate = useNavigate();
  const [firstStatus, setFirst] = useState();
  const [secondStatus, setSecond] = useState();
  const [thirdStatus, setThird] = useState();
  const [fouthStatus, setFourth] = useState();
  const [fifthStatus, setFifth] = useState();
  const [sixthStatus, setSixth] = useState();
  const [cupStatus, setCupStatus] = useState();

  const [user, setUser] = useState(null);


  const userId = user;

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, (user) => {
       if(user.uid == "dpnQPGXw8udz0rwA8lUIFQ83mYp1"){
          setUser("UDLUzchfSsVAAcl5ERXeaSmDy2o1"); 
        }else{
          setUser(user.uid); 
        }
    });

    return () => unsubscribe();
  }, []);


const fetchData = async () => {
  const docRef = doc(db, `${userId}/oldData/type`);
  
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    const data = docSnap.data();
  } else {
    console.log("Document байхгүй байна!");
  }
};


  useEffect( () =>  {

   fetchData();

    

      const firstUrl = query(ref(db, `data/${userId}${branchNumber}/product/a/position`))
      onValue(firstUrl, (snapshot) => {
          const data = snapshot.val()
          setFirst(data)
      });
      const secondUrl = query(ref(db, `data/${userId}${branchNumber}/product/b/position`))
      onValue(secondUrl, (snapshot) => {
          const data = snapshot.val()
          setSecond(data)
      });
      const thirdUrl = query(ref(db, `data/${userId}${branchNumber}/product/c/position`))
      onValue(thirdUrl, (snapshot) => {
          const data = snapshot.val()
          setThird(data)
      });


      const fourthUrl = query(ref(db, `data/${userId}${branchNumber}/product/d/position`))
      onValue(fourthUrl, (snapshot) => {
          const data = snapshot.val()
          setFourth(data)
      });

      const fifthUrl = query(ref(db, `data/${userId}${branchNumber}/product/e/position`))
      onValue(fifthUrl, (snapshot) => {
          const data = snapshot.val()
          setFifth(data)
      });
      const sixthUrl = query(ref(db, `data/${userId}${branchNumber}/product/f/position`))
      onValue(sixthUrl, (snapshot) => {
          const data = snapshot.val()
          setSixth(data)
      });

      const cupUrl = query(ref(db, `data/${userId}${branchNumber}/config/cup`))
      onValue(cupUrl, (snapshot) => {
          const data = snapshot.val()
          setCupStatus(data)
      });
      
  }, [user]);



  





  const firstProductOn = () => {
    swal({
        title: "Орео бэлтгэх гэж байна. Та аяга эхлээд буулгах команд өгсөн үү",
        icon: "warning",
        buttons: true,
        dangerMode: false,
        
      })
      .then((willDelete) => {
        if (willDelete) {
            update(ref(db, `data/${userId}${branchNumber}/product/a`), {position: true}).then(() => {
                console.log("Бэлгэж байна")
            });
          swal("Бэлгэж байна", {
            icon: "success",
          });
          
        } else {
          swal("Цуцлагдлаа");
        }
      });
    
}
const firstProductOff = () => {
    update(ref(db, `data/${userId}${branchNumber}/product/a`), {position: false}).then(() => {
        console.log("Бэлгэж байна")
    });
}
const secondProductOn = () => {
    swal({
        title: "Ногоон цайны Латте бэлтгэх гэж байна. Та аяга эхлээд буулгах команд өгсөн үү",
        icon: "warning",
        buttons: true,
        dangerMode: false,
        
      })
      .then((willDelete) => {
        if (willDelete) {
            update(ref(db, `data/${userId}${branchNumber}/product/b`), {position: true}).then(() => {
                console.log("Бэлгэж байна")
            });
          swal("Бэлгэж байна", {
            icon: "success",
          });
        } else {
          swal("Цуцлагдлаа");
        }
      });

}
const secondProductOff = () => {
    update(ref(db, `data/${userId}${branchNumber}/product/b`), {position: false}).then(() => {
        console.log("Бэлгэж байна")
    });

}

const thirdProductOn = () => {

    swal({
        title: "Халуун шоколад бэлтгэх гэж байна. Та аяга эхлээд буулгах команд өгсөн үү",
        icon: "warning",
        buttons: true,
        dangerMode: false,
        
      })
      .then((willDelete) => {
        if (willDelete) {
            update(ref(db, `data/${userId}${branchNumber}/product/c`), {position: true}).then(() => {
                console.log("Бэлгэж байна")
            });
          swal("Бэлгэж байна", {
            icon: "success",
          });
        } else {
          swal("Цуцлагдлаа");
        }
      });
}

const thirdProductOff = () => {

    update(ref(db, `data/${userId}${branchNumber}/product/c`), {position: false}).then(() => {
        console.log("Бэлгэж байна")
    });
}
const fourthProductOn = () => {

    swal({
        title: "Гүзээлзгэнэтэй Латте бэлтгэх гэж байна. Та аяга эхлээд буулгах команд өгсөн үү",
        icon: "warning",
        buttons: true,
        dangerMode: false,
        
      })
      .then((willDelete) => {
        if (willDelete) {
            update(ref(db, `data/${userId}${branchNumber}/product/d`), {position: true}).then(() => {
                console.log("Бэлгэж байна")
            });
          swal("Бэлгэж байна", {
            icon: "success",
          });
        } else {
          swal("Цуцлагдлаа");
        }
      });
}
const fourthProductOff = () => {

    update(ref(db, `data/${userId}${branchNumber}/product/d`), {position: false}).then(() => {
        console.log("Бэлгэж байна")
    });
}

const fifthProductOn = () => {
    swal({
        title: "Гүзээлзгэнэтэй шоколад бэлтгэх гэж байна. Та аяга эхлээд буулгах команд өгсөн үү",
        icon: "warning",
        buttons: true,
        dangerMode: false,
        
      })
      .then((willDelete) => {
        if (willDelete) {
            update(ref(db, `data/${userId}${branchNumber}/product/e`), {position: true}).then(() => {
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

const fifthProductOff = () => {
    update(ref(db, `data/${userId}${branchNumber}/product/e`), {position: false}).then(() => {
        console.log("Бэлгэж байна")
    });
}


const sixthProductOn = () => {

    swal({
        title: "Гүзээлзгэнэтэй Ногоон Цай бэлтгэх гэж байна. Та аяга эхлээд буулгах команд өгсөн үү",
        icon: "warning",
        buttons: true,
        dangerMode: false,
        
      })
      .then((willDelete) => {
        if (willDelete) {
            update(ref(db, `data/${userId}${branchNumber}/product/f`), {position: true}).then(() => {
                console.log("Бэлгэж байна")
            });
          swal("Бэлгэж байна", {
            icon: "success",
          });
        } else {
          swal("Цуцлагдлаа");
        }
      });
}
const sixthProductOff = () => {

    update(ref(db, `data/${userId}${branchNumber}/product/f`), {position: false}).then(() => {
        console.log("Бэлгэж байна")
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
            update(ref(db, `data/${userId}${branchNumber}/config`), {cup: true}).then(() => {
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
    update(ref(db, `data/${userId}${branchNumber}/config`), {cup: false}).then(() => {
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
                                <h1 className="m-0">{branchTitle}</h1>
                            </div>
                            <div className="col-sm-6">
                                <ol className="breadcrumb float-sm-right">
                                    <li className="breadcrumb-item active">ENJOY24</li>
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
                                                {firstStatus ? <div className="card">
                                                    <div className="card-header">
                                                    Орео
                                                    </div>

                                                    <div className="card-body">
                                                        {
                                            <div className="btn btn-app bg-danger"
                                            onClick={firstProductOff}>
                                            <span className="badge bg-warning">on</span>
                                            <i className="fas fa-stop"></i>
                                            Цуцлах
                                        </div>  
                                        } </div>
                                                </div>: <div className="card">
                                                    <div className="card-header">
                                                    Орео
                                                    </div>

                                                    <div className="card-body">
                                                        {
                                            <div className="btn btn-app bg-success"
                                            onClick={firstProductOn}>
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
                                                {secondStatus ? <div className="card">
                                                    <div className="card-header">
                                                    Ногоон цайны Латте
                                                    </div>

                                                    <div className="card-body">
                                                        {
                                            <div className="btn btn-app bg-danger"
                                            onClick={secondProductOff}>
                                            <span className="badge bg-warning">on</span>
                                            <i className="fas fa-stop"></i>
                                            Цуцлах
                                        </div>  
                                        } </div>
                                                </div>: <div className="card">
                                                    <div className="card-header">
                                                    Ногоон цайны Латте
                                                    </div>

                                                    <div className="card-body">
                                                        {
                                            <div className="btn btn-app bg-success"
                                            onClick={secondProductOn}>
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
                                                {thirdStatus ? <div className="card">
                                                    <div className="card-header">
                                                    Халуун шоколад
                                                    </div>

                                                    <div className="card-body">
                                                        {
                                            <div className="btn btn-app bg-danger"
                                            onClick={thirdProductOff}>
                                            <span className="badge bg-warning">on</span>
                                            <i className="fas fa-stop"></i>
                                            Цуцлах
                                        </div>  
                                        } </div>
                                                </div>: <div className="card">
                                                    <div className="card-header">
                                                    Халуун шоколад
                                                    </div>

                                                    <div className="card-body">
                                                        {
                                            <div className="btn btn-app bg-success"
                                            onClick={thirdProductOn}>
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
                                                {fouthStatus ? <div className="card">
                                                    <div className="card-header">
                                                    Гүзээлзгэнэтэй Латте
                                                    </div>

                                                    <div className="card-body">
                                                        {
                                            <div className="btn btn-app bg-danger"
                                            onClick={fourthProductOff}>
                                            <span className="badge bg-warning">on</span>
                                            <i className="fas fa-stop"></i>
                                            Цуцлах
                                        </div>  
                                        } </div>
                                                </div>: <div className="card">
                                                    <div className="card-header">
                                                    Гүзээлзгэнэтэй Латте
                                                    </div>

                                                    <div className="card-body">
                                                        {
                                            <div className="btn btn-app bg-success"
                                            onClick={fourthProductOn}>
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
                                                {fifthStatus ? <div className="card">
                                                    <div className="card-header">
                                                    Гүзээлзгэнэтэй шоколад
                                                    </div>

                                                    <div className="card-body">
                                                        {
                                            <div className="btn btn-app bg-danger"
                                            onClick={fifthProductOff}>
                                            <span className="badge bg-warning">on</span>
                                            <i className="fas fa-stop"></i>
                                            Цуцлах
                                        </div>  
                                        } </div>
                                                </div>: <div className="card">
                                                    <div className="card-header">
                                                    Гүзээлзгэнэтэй шоколад
                                                    </div>

                                                    <div className="card-body">
                                                        {
                                            <div className="btn btn-app bg-success"
                                            onClick={fifthProductOn}>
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
                                                {sixthStatus ? <div className="card">
                                                    <div className="card-header">
                                                    Гүзээлзгэнэтэй Ногоон Цай
                                                    </div>

                                                    <div className="card-body">
                                                        {
                                            <div className="btn btn-app bg-danger"
                                            onClick={sixthProductOff}>
                                            <span className="badge bg-warning">on</span>
                                            <i className="fas fa-stop"></i>
                                            Цуцлах
                                        </div>  
                                        } </div>
                                                </div>: <div className="card">
                                                    <div className="card-header">
                                                    Гүзээлзгэнэтэй Ногоон Цай
                                                    </div>

                                                    <div className="card-body">
                                                        {
                                            <div className="btn btn-app bg-success"
                                            onClick={sixthProductOn}>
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