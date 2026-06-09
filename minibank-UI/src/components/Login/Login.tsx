import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { saveAuthData } from "../../services/authStorage";
import styles from "./Login.module.scss"

import classNames from "classnames/bind";
const cx = classNames.bind(styles);
function Login() {
    const navigate = useNavigate();
    //hook
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [flag, setFlag] = useState<boolean>(false);

    const handleClick = async () => {
        //Gọi API tới backend để thực hiện đăng nhập
        if (!email || !password) {
            alert("Vui lòng nhập email và mật khẩu");
            return;
        }

        try {
            const serverHost = import.meta.env.VITE_SERVER_HOST;
            const serverPort = import.meta.env.VITE_SERVER_PORT;
            const serverEndpoint = `${serverHost}:${serverPort}/login`;
            
            const response = await fetch(serverEndpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            if (response.ok) {
                const data = await response.json();
                alert("Đăng nhập thành công");
                setFlag(true);
                saveAuthData(data);
                navigate('/dashboard');
            } else {
                const errorData = await response.json();
                alert(`Đăng nhập thất bại: ${errorData.message || "Email hoặc mật khẩu không đúng"}`);
                setFlag(false);
            }
        } catch (error) {
            alert("Lỗi kết nối: Không thể kết nối đến server");
            console.error("Login error:", error);
            setFlag(false);
        }
    };
    return (
        <div className={cx("Login")}>
            <div className={cx("login-form")}>
                <div className={cx("title")}>
                    {
                        flag ? <p>Chào mừng trở lại {email}</p> : <p>Chào mừng trở lại</p>
                    }
                    <p>Vui lòng đăng nhập vào tài khoản của bạn</p>
                </div>

                <div className={cx("info-form")}>
                    <div className={cx("phone-number")}>
                        <p>Email</p>
                        <input
                            onChange={(e) => setEmail(e.target.value)}
                            value={email}
                            type="text"
                            placeholder="Nhập tên đăng nhập" />
                    </div>
                    <div className={cx("password")}>
                        <p>Mật khẩu</p>
                        <input
                            onChange={(e) => setPassword(e.target.value)}
                            value={password}
                            type="password" placeholder="Nhập mật khẩu" />
                    </div>
                </div>

                <div className={cx("forget-password")}>
                    <p>Quên mật khẩu</p>
                </div>

                <div className={cx("login-btn")} onClick={handleClick}>
                    <button type="button">Đăng nhập</button>
                </div>

                <div className={cx("register-suggest")}>
                    <p>Bạn chưa có tài khoản? </p>
                    <p>Tạo mới</p>
                </div>
            </div>
            <div className={cx("security-info")}>
                <p>Bảo mật chuẩn PCI DSS</p>
                <p>Mã Hoá 256bit</p>
            </div>
        </div>
    )
}
export default Login;