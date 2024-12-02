import logo from './logo.svg';
import './App.css';
import {Route, Routes} from "react-router-dom";
import axios from "axios";
import {constants} from "./utils/constant";
import {useEffect} from "react";
import BlueprintEditor from "./Blueprint/BlueprintEditor";
import ModelList from "./Introduction/Models/ModelList";
import CodeList from "./Introduction/CodeList/CodeList";
import Landing from "./CodeEditor/Landing";
import Introduction from "./Introduction/Introduction";

function App() {
    useEffect(() => {
        console.log('APP')
        const params = {
            name: 'root',
            password: '123456'
        }
        axios.post(constants.LOGINURL + '/user/login',
            params, {
                headers: {
                    "Content-Type": 'application/json'
                }
            }
        ).then(r => {
            console.log(r)
            localStorage.jwt = r.data.jwt;
        })
    }, []);

    return (
        <div>
            {/*<Link to="/landing" className="link">代码编辑器</Link>*/}
            {/*<Link to="/blueprint" className="link">蓝图编辑器</Link>*/}
            <Routes>
                <Route
                    path="/editor/:id/:filename"
                    loader={async ({params}) => {
                        const res = axios.post(
                            constants.BASEURL + "/file/downloadfile",
                            {
                                id: Number(params.id)
                            },
                            {
                                headers: {
                                    "Authorization": constants.JWT_HEADER + localStorage.getItem('jwt'),
                                }
                            }
                        )
                        params.url = res
                    }}
                    action={({params}) => {
                    }}
                    element={<Landing/>}
                />
                <Route
                    path="/blueprint/:filename/:nodetype"
                    loader={({params}) => {
                    }}
                    action={({params}) => {
                    }}
                    element={<BlueprintEditor/>}
                />
                <Route
                    path="/introduction"
                    loader={({params}) => {
                    }}
                    action={({params}) => {
                    }}
                    element={<Introduction/>}
                />
            </Routes>
        </div>
    );
}

export default App;
