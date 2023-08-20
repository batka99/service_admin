import React, { useState } from "react";
import axios from "axios"

const UserContext = React.createContext();




export const UserStore = (props) => {
    const [state, setState] = useState();
    const [data, setData] = useState();




    // const autoRenewTokenAfterMillisec = (milliSec) => {
    //   // token shinechleh code
    //   axios.post("https://securetoken.googleapis.com/v1/token?key=ozhGWzXOWsn9pWB3BVYSjZVlBBsQ4hSH7cnRubkH",
    //       {   
    //         grant_type: "refresh_token",
    //         refresh_token: localStorage.getItem("refreshToken"),
    //       }
    //     )
    //     .then((result) => {
    //       console.log("Token refreshed .....", result);
    //       const token = result.data.id_token;
    //       const userId = result.data.user_id;
    //       const expiresIn = result.data.expires_in;
    //       const expireDate = new Date(new Date().getTime() + expiresIn * 1000);
    //       const refreshToken = result.data.refresh_token;
    //       loginUserSuccess(token, userId, expiresIn, expireDate, refreshToken);
    //     })
    //     .catch((err) => {
    //       setState({
    //         ...state,
    //         logginIn: false,
    //         // error: err.message,
    //         // errorCode: err.code,
    //         token: null,
    //         userId: null,
    //         expireDate: null,
    //       });
    //     });
  
    //   // avtomat logout
    //   setTimeout(() => {
    //     // logout
    //     autoRenewTokenAfterMillisec(360000);
    //   }, milliSec);
    // };




    const loginUser = (email, password) =>{
        alert("logged in")
    }





    return (
        <UserContext.Provider value={{loginUser}}>
          {props.children}
        </UserContext.Provider>
      );


    

}
export default UserContext;