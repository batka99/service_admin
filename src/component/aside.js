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
        <Link href="#" className="brand-link">
          <img src="dist/img/ez-logo.png" alt="" className="brand-image elevation-3"  />
          <span className="brand-text font-weight-light">EZ23/01</span>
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