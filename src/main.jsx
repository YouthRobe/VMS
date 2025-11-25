// import React from "react";
// import ReactDOM from "react-dom/client";
// import App from "./App.jsx";
// import { BrowserRouter } from "react-router-dom";
// import './index.css'
// import { FileProvider } from "./context/FileContext";
// import { Toaster } from "react-hot-toast";


// ReactDOM.createRoot(document.getElementById("root")).render(
//   <BrowserRouter>
//    <FileProvider>
//       <App />
//       <Toaster position="top-center" reverseOrder={false} />
//     </FileProvider>
//   </BrowserRouter>
// );


import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import {FileProvider} from "./Context/FileContext"
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <FileProvider>
      <App />
    </FileProvider>
  </BrowserRouter>
);
