
import "/node_modules/bootstrap/dist/css/bootstrap.min.css";
// import "/node_modules//bootstrap-icons/font/bootstrap-icons.css";
import { Link } from "react-router-dom";
function SideBar() {
  return (
    <div clssNme="container-fluid">
      <div className="row">
        <div className="bg-dark col-auto col-md-3 min-vh-100 d-flex justify-content">
          <div>
            <Link className="text-docoration-none text-white d-flex align-itemcenter ms-3 mt-2" to={"/"}>
              <i className="fs-4 bi bi-speedometer"></i>
              <span className="ms-1 fs-4">Ekub </span>

            </Link>

            <ul className="nav nav-pills flex-column">
              {/* <li class="nav-item text-white fs-4">
                <Link class="nav-link  text-white fs-5" aria-current="page" to={"/"}>
                  <i className="bi bi-spreedometer2"></i>
                  <span className="ms-2">Member</span>
                </Link>
              </li>
              <li class="nav-item text-white fs-4">
                <Link class="nav-link  text-white fs-5" aria-current="page" to={'/listEkubMember'}>
                  <i className="bi bi-house"></i>
                  
                  <span className="ms-2">List of Home</span>
                </Link>
              </li>
              <li class="nav-item text-white fs-4">
                <Link class="nav-link  text-white fs-5" aria-current="page" to={"/AddEkubMember"}>
                  <i className="bi bi-table"></i>
                  <span className="ms-2">Add New Ekub Member</span>
                </Link>
              </li>
              <li class="nav-item text-white fs-4">
                <Link class="nav-link  text-white fs-5" aria-current="page">
                  <i className="bi bi-table"></i>
                  <span className="ms-2">Payed</span>
                </Link>
              </li> */}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
export default SideBar;
