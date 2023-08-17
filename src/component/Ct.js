import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import mn from 'date-fns/locale/mn';
import React, { useState, useEffect } from 'react';
import { getDatabase, ref,onValue, update, orderByChild, equalTo, query, push, child, where, startAt } from "firebase/database";
import axios from "axios";
import AsyncStorage from '@react-native-async-storage/async-storage';


function Cs() {

  
    return ( <>
    <div className="content-wrapper">
    <div className="content-header">
      <div className="container-fluid">
        <div className="row mb-2">
          <div className="col-sm-6">
            <h1 className="m-0">Тохиргоо</h1>
          </div>
          <div className="col-sm-6">
            <ol className="breadcrumb float-sm-right">
              <li className="breadcrumb-item active">EZ coffee to go</li>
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
        <h3 className="card-title">Хуулга</h3>
      </div>
      {/* ./card-header */}
      <div className="card-body">
        this is settings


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

export default Cs;