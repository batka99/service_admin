import { NavLink, useNavigate, Link } from 'react-router-dom'



function Aside() {
  const navigate = useNavigate();




  const onNavigateHome = () => {
    navigate("/home")
  }
  const onNavigateSettings = () => {
    navigate("/settings")
  }





    return ( 
        <aside className="main-sidebar sidebar-dark-primary elevation-4">
        <a href="#" className="brand-link">
          <img src="dist/img/ez-logo.png" alt="" className="brand-image elevation-3"  />
          <span className="brand-text font-weight-light">EZ-coffee to go</span>
        </a>
        <div className="sidebar">
          <div className="user-panel mt-3 pb-3 mb-3 d-flex">
            <div className="image">
              <img src="dist/img/user2-160x160.jpg" className="img-circle elevation-2" alt="User Image" />
            </div>
            <div className="info">
              <a href="#" className="d-block">Батсүрэн</a>
            </div>
          </div>
    
          <nav className="mt-2">
            <ul className="nav nav-pills nav-sidebar flex-column" data-widget="treeview" role="menu" data-accordion="true">
              <li className="nav-item">
             
                <NavLink to="/home" className="nav-link">
                  <i className="nav-icon fas fa-tachometer-alt" />
                  <p>
                    Мэдээллийн самбар
                  </p>
                  </NavLink>
    
              </li>
              <li className="nav-item ">
                <NavLink to="/settings" className="nav-link">
                <i class="nav-icon far fa-plus-square"></i>
                  <p>
                    Тохиргоо
                  </p>
                </NavLink>
    
              </li>
            </ul>
          </nav>
        </div>
      </aside>
    );
}

export default Aside;