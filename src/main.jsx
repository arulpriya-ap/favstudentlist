import React from "react";
import ReactDom from "react-dom/client";
import App from "./App";
import StudentArrContextProvider from "./StudentContext";


const root = ReactDom.createRoot(document.getElementById("root"))


root.render(<div>
  <StudentArrContextProvider>
  <App> </App>
  </StudentArrContextProvider>
</div>)