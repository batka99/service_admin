import Home from './component/home';
import Login from './component/login';
import React, {useState, useEffect} from 'react';
import { BrowserRouter as Router} from 'react-router-dom';
import {Routes, Route} from 'react-router-dom';
import Setting from './component/settings';
import Controller from './component/controller';





function App() {
  const [isLoggedIn, setIsLoggedIn] = useState();



  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/home" element={<Home/>}/>
          <Route path="/" element={<Login/>}/>
          <Route path="/settings" element={<Setting/>}/>
          <Route path="/controller" element={<Controller/>}/>
          <Route path="/old" element={<Controller/>}/>
        </Routes>
    </div>
    </Router>
  );
}

export default App;
