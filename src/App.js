import Home from './component/home';
import Login from './component/login';
import React, {useState, useEffect} from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Setting from './component/settings';
import Controller from './component/controller';
import { AuthProvider } from './component/context/context';
import MainScreen from './screens/mainScreen/mainScreen';





function App() {
  const [isLoggedIn, setIsLoggedIn] = useState();



  return (
    <AuthProvider>
      <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/home" element={<Home/>}/>
          <Route path="/" element={<Login/>}/>
          <Route path="/settings" element={<Setting/>}/>
          <Route path="/controller" element={<Controller/>}/>
          <Route path="/old" element={<Controller/>}/>
          <Route path="/main" element={<MainScreen/>}/>
        </Routes>
    </div>
    </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
