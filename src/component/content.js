import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { onAuthStateChanged, signOut  } from "firebase/auth";
import mn from 'date-fns/locale/mn';
import React, { useState, useEffect } from 'react';
import { getDatabase, ref,onValue, update, orderByChild, equalTo, query, push, child, where, startAt } from "firebase/database";
import axios from "axios";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { auth } from './auth/auth';

const userId = await AsyncStorage.getItem("websqtransmission:higlin909121e")


function Content(props) {
  const [startDate, setStartDate] = useState(new Date());
  const [dayData, setDayData] = useState();
  const [name, setName] = useState();
  const [monthData, setMonthData] = useState();
  const [yearData, setYearData] = useState();
  // const [userId, setUsers] = useState();
  const [dayIcome, setDayIncome] = useState(); 
  const [monthIcome, setMonthIncome] = useState();

  const [yearIcome, setYearIncome] = useState();

  const [days, setDays] = useState(new Date());
  const db = getDatabase();
  
  

 useEffect(() => {

     



        
        // onAuthStateChanged(auth, (user) => {
        //   if (user) {
        //     // User is signed in, see docs for a list of available properties
        //     // https://firebase.google.com/docs/reference/js/firebase.User
        //     const uid = user.uid;
        //     console.log("aaaaaaaaaaaaaaaaaaaaa" + uid)
        //     setUsers(uid)
        //     // ...
        //     console.log("uid", uid)
            
        //   } else {
        //     // User is signed out
        //     // ...

        //   }
        // });

        const refName = query(ref(db, `data/${userId}/name`))
        onValue(refName, (snapshot) => {
          const data = snapshot.val()
          if(data===null){
            setName(false)
          }else{
            setName(data)
          }
        });


    const refUrl = query(ref(db, `data/${userId}/sales`), orderByChild("date"), equalTo(`${startDate.getFullYear()}-${startDate.getMonth()+1}-${startDate.getDate()}`))
              onValue(refUrl, (snapshot) => {
                const data = snapshot.val()
                const dataList = [];
                if(data===null){
                  setDayData(false)
                }else{
                for (let id in data) 
                  {dataList.push({id, ...data[id] });}
                  setDayData(dataList);

                  const arr = Object.entries(dataList)
                  let sum = 0;
                  arr.forEach(el=>{
                    setDayIncome(sum += parseInt(el[1].price))
                  })
                  
      
                }
              });

              getDayData();
              getMonthData();
              getYearData();


}, []);

  const addData =()=>{    
    
    const newPostKey = push(child(ref(db), `data/${userId}/sales`)).key;
      update(ref(db, `data/${userId}/sales/` + newPostKey), {
        date: `${new Date().getFullYear()}-${new Date().getMonth()+1}-${new Date().getDate()}`,
        date: `2023-8-17`,
        time: `${new Date().getHours() + ":" + new Date().getMinutes()}`,
        type: "Latte",
        price: "4500"
      }).then(() => {
        alert("ok")
      });

  
  }

  const checkAllData = () =>{
    const refUrlDay = query(ref(db, `data/${userId}/sales`), orderByChild("date"), equalTo(`${startDate.getFullYear()}-${startDate.getMonth()+1}-${startDate.getDate()}`))
            onValue(refUrlDay, (snapshot) => {
              const data = snapshot.val()
           
              const dataList = [];
              if(data===null){
                setDayData(false)
              }else{
                for (let id in data) 
              {dataList.push({id, ...data[id] });}
                setDayData(dataList);

              }
            });


  }

  const getDayData = (e) => {
    const refUrl = query(ref(db, `data/${userId}/sales`), orderByChild("date"), equalTo(`${startDate.getFullYear()}-${startDate.getMonth()+1}-${startDate.getDate()}`))
            onValue(refUrl, (snapshot) => {
              const data = snapshot.val()
       
              const dataList = [];
              if(data===null){
                setDayData(false)
              }else{
                
                for (let id in data) 
              {dataList.push({id, ...data[id] });}
              setDayData(dataList);
              console.log("dataList");
                const arr = Object.entries(dataList)
                    let sum = 0;
                    arr.forEach(el=>{
                      setDayIncome(sum += parseInt(el[1].price))
                    })

              }
            });

}
const getMonthData = (e) => {
  const refUrl = query(ref(db, `data/${userId}/sales`), orderByChild("date"), startAt(`${startDate.getFullYear()}-${startDate.getMonth()+1}`))
          onValue(refUrl, (snapshot) => {
            const data = snapshot.val()
     
            const dataList = [];
            if(data===null){
              setMonthData(false)
            }else{
              for (let id in data) 
              {dataList.push({id, ...data[id] });}
              setMonthData(dataList);
              const arr = Object.entries(dataList)
                    let sum = 0;
                    arr.forEach(el=>{
                      setMonthIncome(sum += parseInt(el[1].price))
                    })
            }
          });
}
const getYearData = (e) => {
  const refUrl = query(ref(db, `data/${userId}/sales`), orderByChild("date"), startAt(`${startDate.getFullYear()}`))
          onValue(refUrl, (snapshot) => {
            const data = snapshot.val()
            const dataList = [];
            if(data===null){
              setYearData(false)
            }else{
              for (let id in data) 
              {dataList.push({id, ...data[id] });}
              setYearData(dataList);
              const arr = Object.entries(dataList)
                    let sum = 0;
                    arr.forEach(el=>{
                      setYearIncome(sum += parseInt(el[1].price))
                    })
            }
          });
}



  

    
  
    return ( <>
    <div className="content-wrapper">
    <div className="content-header">
      <div className="container-fluid">
        <div className="row mb-2">
          <div className="col-sm-6">
            <h1 className="m-0">{name}</h1>
          </div>
          <div className="col-sm-6">
            <ol className="breadcrumb float-sm-right">
              <li className="breadcrumb-item active"> <p>Мэдээллийн самбар</p></li>
            </ol>
          </div>
        </div>
      </div>
    </div>
    <section className="content">
      <div className="container-fluid">
      <div className="row">
      <DatePicker className="mb-4 form-control" 
      dateFormat="yyyy/MM/dd"
      locale={mn}
      selected={startDate}
      // onSelect={getDate} 
      onChange={(date) => setStartDate(date)}       
      />
      <button onClick={getDayData} className="btn mb-4 bg-success">Шалгах</button>

      </div>
        <div className="row">
          <div className="col-lg-4 col-4">
            <div className="small-box bg-info">
              <div className="inner">
                {/* {data.map((element, index)=>(<>hi</>))} */}
                {dayData? <h3>{dayData.length}</h3>: <h3>0</h3>}
                <p> Өдрийн захиалгын тоо</p>
                <h5> Орлого: {dayIcome}₮</h5>
              </div>
              <div className="icon">
                <i className="ion ion-cash" />
              </div>
              {/* <a href="#" className="small-box-footer">Дэлгэрэнгүй <i className="fas fa-arrow-circle-right" /></a> */}
            </div>
          </div>
          {/* <div className="col-lg-4 col-6">
            <div className="small-box bg-success">
              <div className="inner">
                <h3>{props.week}<sup style={{fontSize: 20}}></sup></h3>
                <p>7 хоногийн захиалгын тоо</p>
              </div>
              <div className="icon">
                <i className="ion ion-stats-bars" />
              </div>
            </div>
          </div> */}
          <div className="col-lg-4 col-4">
            <div className="small-box bg-warning">
              <div className="inner">
              {monthData? <h3>{monthData.length}</h3>: <h3>0</h3>}
                <p>Сарын захиалгын тоо</p>
                <h5> Орлого: {monthIcome}₮</h5>
              </div>
              <div className="icon">
                <i className="ion ion-calendar" />
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-4">
            <div className="small-box bg-danger">
              <div className="inner">
              {yearData? <h3>{yearData.length}</h3>: <h3>0</h3>}
                <p>Жилийн захиалыг тоо</p>
                <h5> Орлого: {yearIcome}₮</h5>
              </div>
              <div className="icon">
                <i className="ion ion-pie-graph" />
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
    <section className="content">
      <div className="container-fluid">
          {/* /.row */}
<div className="row">
  <div className="col-12">
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Хуулга</h3>
      </div>
      {/* ./card-header */}
      <div className="card-body col-12">
        <table className="table  table-sm ">
          <thead>
            <tr style={{textAlign:"center"}} className="bg-success" >
              <th>№</th>
              <th>Нэр</th>
              <th>Огноо</th>
              <th>Цаг</th>
              <th>Үнэ</th>
              <th>Төрөл</th>
            </tr>
          </thead>
          <tbody style={{textAlign:"center"}}>
            {dayData? dayData.map((item,index)=><>
            <tr data-widget="expandable-table" aria-expanded="true" key={index}>
              <td>{index + 1}</td>
              <td>{item.type}</td>
              <td>{item.date}</td>
              <td>{item.time}</td>
              <td style={{color:"green"}}>{item.price}₮</td>
              <td >{item.payment}</td>
            </tr></>): <td colSpan={5}>Одоогоор захиалга хийгдээгүй байна.</td>}
          </tbody>
        </table>




      </div>
      {/* /.card-body */}
    </div>
    {/* /.card */}
  </div>
</div>

      </div>

{/* /.row */}

 

   
    </section>
  </div>
    </>);
}

export default Content;
