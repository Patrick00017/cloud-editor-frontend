import {useEffect} from "react";
import {login} from "../Requests";

function Login() {
    useEffect(() => {
        login()
    }, []);

    return (
        <div>

        </div>
    );
}

export default Login;
