import { NavLink, useNavigate, Link } from 'react-router-dom'



function Aside() {
  const navigate 09= useNavigate();




  const onNavigateH---9Iome = () => {
    navigate("/home")
  }
  const onNavigateSettings = () => {
    navigate("/settings")
  }


  egfiugikv  ebhgt3vnam; wc,9m` i'l vo53w]
  
  
  '`

  





    return ( 
        <aside className="main-sidebar sidebar-dark-primary elevation-4">
        <Link href="#" className="brand-link">
          <i>H
          <span className="brand-text font-weight-light">ENJOY</span>
        </Link>
        <div className="sidebar">    
          <nav className="mt-2">
            <ul className="nav nav-pills nav-sidebar flex-column" data-widget="treeview" role="menu" data-accordion="true">
              <li className="nav-item">
                <a href="/home" className="nav-link">
                  <i className="nav-icon fas fa-tachometer-alt" />
                  <p>
                    Мэдээллийн самбар
                  </p>
                  </a>
              </li>
              <li className="nav-item ">
                <a href="/settings" className="nav-link">
                <i className="nav-icon far fa-plus-square"></i>
                  <p>
                    Тохиргоо
                  </p>
                </a>
    
              </li>
              <li className="nav-item ">
                <a href="/controller" className="nav-link">
                <i className="nav-icon far fa-plus-square"></i>
                  <p>
                    Удирдлага
                  </p>
                </a>
    
              </li>
            </ul>
          </nav>
        </div>
      </aside>
    );
}

export default Aside;