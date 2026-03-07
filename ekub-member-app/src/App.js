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


// import React, { useState, useEffect } from 'react';

// const MyComponent = () => {
//   // State to store fetched data
//   const [posts, setPostes]=useState();

//   // Fetch data from JSON endpoint when component mounts
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/posts');
//         if (!response.ok) {
//           throw new Error('Network response was not ok');
//         }
//         const jsonData = await response.json();
//         setPostes(posts);
//       } catch (error) {
//         console.error('Error fetching data:', error);
//       }
//     };

//     fetchData();
//   }, []); // Empty dependency array means this effect runs only once, similar to componentDidMount

//   return (
//     <div>
//       <h1>My Component</h1>
//       <ul>
//         {/* Map over the data array and display each element */}
//         {posts.map(item => (
//           <li key={item.id}>{item.title}</li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default MyComponent;








// import axios from 'axios';
// import React , {useEffect} from "react"

// const Posts=()=>{
  
//   const [posts, setPostes]=React.useState();
  
//   useEffect(()=>{
//     getPosts();
//   },[])
  
//   const getPosts=()=>{
//     axios.get(`https://jsonplaceholder.typicode.com/posts`)
//     .then((res)=>{
//       setPostes(res.data);
//       console.log(posts)
//     })
//     .catch((err)=>console.error(err))
//   }
  
//   return(
//   <ul>
//       {
//         posts.map((post)=>(
//         <li key={post.id}>
//           title:{post.title},
//             <div>
//               body:{post.body}
//             </div>
//             <hr/>
//             <br/>
//         </li>
//         ))}
//   </ul>
//       )
// };
// export default Posts;