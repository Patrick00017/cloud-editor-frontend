import {useEffect} from "react";
import {login} from "../Requests";
// import './Login.css';

function Login() {
    useEffect(() => {
        login()
    }, []);

    return (
        <div className="login-container">
            <h2>跨媒体数据融合计算软件平台</h2>
            <form>
                <div className="form-group">
                    <label htmlFor="username">用户名:</label>
                    <input type="text" id="username" name="username" required />
                </div>
                <div className="form-group">
                    <label htmlFor="password">密码:</label>
                    <input type="password" id="password" name="password" required />
                </div>
                <button type="submit">确定</button>
            </form>
        </div>
    );
}

export default Login;
