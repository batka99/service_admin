import React, { useState, useEffect } from 'react';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { getDoc, doc, orderBy } from "firebase/firestore";
import dbFirestore from "../component/auth/auth";
import moment from 'moment';
import { ref, onValue, query, getDatabase } from "firebase/database";
import AsyncStorage from '@react-native-async-storage/async-storage';

function Content(props) {
  const [startDate, setStartDate] = useState(new Date());
  const [day, setDay] = useState([]);
  const [month, setMonth] = useState([]);
  const [year, setYear] = useState([]);
  const [dayIncome, setDayIncome] = useState(0);
  const [monthIncome, setMonthIncome] = useState(0);
  const [yearIncome, setYearIncome] = useState(0);
  const [name, setName] = useState('');
  const [oldData, setOldData] = useState({ month: 0, yearAmount: 0, year: 0, monthAmount: 0 });

  const db = getDatabase();

  useEffect(() => {
    const fetchData = async () => {
      try {
        await getOldData();
        await getFirestoreData();
        const userId = await AsyncStorage.getItem("websqtransmission:higlin909121e");
        const refName = query(ref(db, `data/${userId}/name`));
        onValue(refName, (snapshot) => {
          const data = snapshot.val();
          setName(data || false);
        });
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []); // empty dependency array ensures it runs only once on mount

  const getOldData = async () => {
    const userId = await AsyncStorage.getItem("websqtransmission:higlin909121e");
    const docRef = doc(dbFirestore, userId, "oldData");
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      setOldData(docSnap.data());
    } else {
      setOldData({ month: 0, yearAmount: 0, year: 0, monthAmount: 0 });
    }
  };

  

  const getFirestoreData = async () => {
    const nowDay = moment(startDate).format('YYYY-MM-DD');
    const nowMonth = moment(startDate).format('YYYY-MM');
    const nowYear = moment(startDate).format('YYYY');
  
    const docRef = doc(dbFirestore, "branch1", "sales");
    const docSnap = await getDoc(docRef, orderBy("date"));
    const dayList = [];
    const monthList = [];
    const yearList = [];
  
    if (docSnap.exists()) {
      const data = docSnap.data();
  
      Object.keys(data).forEach((key) => {
        const value = data[key];
        if (value.date && value.date.toDate && typeof value.date.toDate === 'function') {
          const date = moment(value.date.toDate());
          const formattedDay = date.format('YYYY-MM-DD');
          const formattedMonth = date.format('YYYY-MM');
          const formattedYear = date.format('YYYY');
  
          if (nowDay === formattedDay) {
            dayList.unshift({ key, ...value });
          }
  
          if (nowMonth === formattedMonth) {
            monthList.push({ key, ...value });
          }
  
          if (nowYear === formattedYear) {
            yearList.push({ key, ...value });
          }
        } else {
          console.warn(`Invalid date format for document with key: ${key}`);
        }
      });
  
      setDay(dayList);
      setMonth(monthList);
      setYear(yearList);
  
      const dayIncomeTotal = dayList.reduce((acc, curr) => acc + parseInt(curr.price), 0);
      const monthIncomeTotal = monthList.reduce((acc, curr) => acc + parseInt(curr.price), 0);
      const yearIncomeTotal = yearList.reduce((acc, curr) => acc + parseInt(curr.price), 0);
  
      setDayIncome(dayIncomeTotal);
      setMonthIncome(monthIncomeTotal);
      setYearIncome(yearIncomeTotal);
    } else {
      console.log("No sales data found.");
    }
  };
  

  return (
    <div className="content-wrapper">
      <div className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6">
              <h1 className="m-0">{name}</h1>
            </div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item active">Мэдээллийн самбар</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
      <section className="content">
        <div className="container-fluid">
          <div className="row">
            <DatePicker
              className="mb-4 form-control"
              dateFormat="yyyy/MM/dd"
              selected={startDate}
              onChange={(date) => setStartDate(date)}
            />
            <button onClick={getFirestoreData} className="btn mb-4 bg-danger">Шалгах</button>
          </div>
          <div className="row">
            <div className="col-lg-4 col-4">
              <div className="small-box bg-info">
                <div className="inner">
                  <h3>{day.length}</h3>
                  <p>Өдрийн захиалгын тоо</p>
                  <h5>Орлого: {dayIncome}₮</h5>
                </div>
                <div className="icon">
                  <i className="ion ion-cash" />
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-4">
              <div className="small-box bg-warning">
                <div className="inner">
                  <h3>{month.length + oldData.month}</h3>
                  <p>Сарын захиалгын тоо</p>
                  <h5>Орлого: {monthIncome + oldData.monthAmount}₮</h5>
                </div>
                <div className="icon">
                  <i className="ion ion-calendar" />
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-4">
              <div className="small-box bg-danger">
                <div className="inner">
                  <h3>{year.length + oldData.year}</h3>
                  <p>Нийт захиалгын тоо</p>
                  <h5>Орлого: {yearIncome + oldData.yearAmount}₮</h5>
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
          <div className="row">
            <div className="col-12">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Хуулга</h3>
                </div>
                <div className="card-body col-12">
                  <table className="table table-sm">
                    <thead>
                      <tr style={{ textAlign: "center" }} className="bg-danger">
                        <th>№</th>
                        <th>Нэр</th>
                        <th>Огноо</th>
                        <th>Цаг</th>
                        <th>Үнэ</th>
                        <th>Төрөл</th>
                      </tr>
                    </thead>
                    <tbody style={{ textAlign: "center" }}>
                      {day.length > 0 ? day.map((item, index) => (
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td>{item.title}</td>
                          <td>{moment(item.date.toDate()).format('YYYY-MM-DD')}</td>
                          <td>{moment(item.date.toDate()).format('HH:mm')}</td>
                          <td>{item.price}</td>
                          <td>{item.type}</td>
                        </tr>
                      )) : (
                        <tr>
                          <td colSpan={6}>Одоогоор захиалга хийгдээгүй байна.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Content;
