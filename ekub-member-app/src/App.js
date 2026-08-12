import "./App.css";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import NavBar from "./layout/NavBar";
import Home from "./pages/Home";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AddEkubMember from "./users/AddEkubMember";
import EditEkubMember from "./users/EditEkubMember";
import ViewEkubMember from "./users/ViewEkubMember";
import SideBar from "./users/SideBarMenu";
import ListOfMember from "./users/ListOfEkubMeber";


function App() {
  return (
    <div className="App">
      <Router>
        <NavBar/>
        <Routes>
          <Route exact path="/" element={<Home/>}/>
          <Route exact path="/addEkubMember" element={<AddEkubMember/>}/>
          <Route exact path="/listEkubMember" element={<ListOfMember/>}/>
          <Route exact path="/sideEkubMember" element={<SideBar/>}/>
          <Route exact path="/editekubmember/:id" element={<EditEkubMember/>}/>
          <Route exact path="/viewuser/:id" element={<ViewEkubMember/>}/>
        </Routes>
      </Router>
    </div>
  );
}
export default App;
