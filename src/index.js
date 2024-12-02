import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import {BrowserRouter, createBrowserRouter, RouterProvider} from "react-router-dom";
import axios from "axios";
import {constants} from "./utils/constant";
import Landing from "./CodeEditor/Landing";
import BlueprintEditor from "./Blueprint/BlueprintEditor";
import Introduction from "./Introduction/Introduction";
import Result from "./Result/Result";
import TestIntroduction from "./Introduction/TestIntroduction";
import DataCenter from "./DataCenter";
import Login from "./Login/login";
import ResultLanding from "./Result/ResultLanding";

const root = ReactDOM.createRoot(document.getElementById('root'));
const router = createBrowserRouter([
    {
        path: '/editor/:id/:filename',
        // loader: async ({params}) => {
        //     return axios.post(
        //         constants.BASEURL + "/file/downloadfile",
        //         {
        //             id: Number(params.id)
        //         },
        //         {
        //             headers: {
        //                 "Authorization": constants.JWT_HEADER + localStorage.getItem('jwt'),
        //             }
        //         }
        //     );
        // },
        element: <Landing/>
    },
    {
        path: '/blueprint/:filename/:nodetype',
        element: <BlueprintEditor/>
    },
    {
        path: '/introduction',
        element: <Introduction/>
    },
    {
        path: '/result',
        element: <ResultLanding />
    },
    {
        path: '/datacenter',
        element: <DataCenter/>
    },
    {
        path: '/intro',
        element: <TestIntroduction/>
    },
    {
        path: '/login',
        element: <Login/>
    },
]);
root.render(
    // <React.StrictMode>
    //     <RouterProvider router={router}/>
    // </React.StrictMode>
    <RouterProvider router={router}/>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
