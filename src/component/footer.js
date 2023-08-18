import React, {useState, useEffect} from 'react';



function Footer() {

    const today = new Date();
    const year = today.getFullYear();


    






    return ( 
        <>
          <footer className="main-footer">
                <strong>Зохиогчийн эрх хуулиар хамгаалагдсан. {year} он</strong>
                <div className="float-right d-none d-sm-inline-block">
              
                </div>
            </footer>
        </>
    );
}

export default Footer;