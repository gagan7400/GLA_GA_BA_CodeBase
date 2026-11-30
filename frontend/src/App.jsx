import Home from "./components/Home.jsx";
import About from "./components/About.jsx";
import "./App.css";
import Form from "./components/Form.jsx";
import Navbar from "./components/Navbar.jsx";
function App() {
  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Form />
    </>
  )
}
export default App;
//npm install react-router-dom 


// import {Home} from "./components/Home.jsx";//named import



// import logo from "./assets/hero.png";
// import LandingPage from "./components/Home.jsx"; 
// function App() {
//   let name = "rajesh";
//   return (
//     <>
//     <LandingPage></LandingPage>
//       <img src={logo} alt="" ></img> 
//       {/* by import from assets  */}
//       <img src="favicon.svg" alt="" />
//       {/* by address from public  */}
//       <label htmlFor=""> {name} </label>
//       <h1 className="h1"> Hello App file {name}</h1>
//     </>
//   )
// }
// export default App;

// // JSX :- javascript and  XML
// //every tag have closed ,
// // component name must start with capital  
//always return single parent element,
// <></> react fragments 
//use curly brackets to write javascript inside return
//className  , htmlFor in place of class and for  attribute
//BA :- 1,7,9,11,12,15,17,22,24,25,27,28,31,33,37,40
//GA :- 4,7,14,15,20,32,33,39,

// JSX :- javascript and  XML
//every tag have closed ,
// component name must start with capital  
//always return single parent element,
// <></> react fragments 
//use curly brackets to write javascript inside return
//className  , htmlFor in place of class and for  attribute
//BA :- 1,7,9,11,12,15,17,22,24,25,27,28,31,33,37,40
//GA :- 4,7,14,15,20,32,33,39,