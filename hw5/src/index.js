import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import ShowList from "./components/ShowList/ShowList.js";

const myComponent = <ShowList />;

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
    <React.StrictMode>
        <ShowList/>
    </React.StrictMode>
);
