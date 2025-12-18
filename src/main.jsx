// main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App1 from "./App1";   // Import App.jsx
import { Provider } from "react-router-dom";
import {store} from "./store.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
 <Provider store={store}>
  <App1/>

 </Provider>
);
