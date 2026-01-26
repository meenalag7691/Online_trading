import React from "react";
function NavBar() {
  return (
    <div>
      <nav class="navbar navbar-expand-lg  border-bottom" style={{backgroundColor:"#FFF"}}>
        <div class="container p-2">
          <a class="navbar-brand" href="aa">
           <img src='images/logo.svg' alt="zerodha" style={{width:"25%"}}></img>
          </a>
          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarSupportedContent">
           
            <form class="d-flex" role="search">
               <ul class="navbar-nav me-auto mb-2 mb-lg-0">
              <li class="nav-item">
                <a class="nav-link active" aria-current="page" href="aa">
                  Signup
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link  active" href="aa">
                  About
                </a>
              </li>
             <li class="nav-item">
                <a class="nav-link  active" href="aa">
                  Product
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link  active" href="aa">
                 Pricing
                </a>
              </li>
              
              <li class="nav-item">
                <a class="nav-link  active" href="aa">
                 Support
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link  active" href="aa">
                 <i class="fa fa-bars" aria-hidden="true"></i>
                </a>
                </li>
            </ul>
            </form>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default NavBar;
