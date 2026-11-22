import { Link, useNavigate } from "react-router-dom";
import Button from "../../components/common/Button";
import "./auth.css";
import { useState } from "react";
function Login({ setUserStatus, setUserData }) {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();
  function handleSetLoginData(name, value) {
    setLoginData({ ...loginData, [name]: value });
  }

  function handleLogin(e) {
    e.preventDefault();
    fetch("http://localhost:3000/login", {
      method: "POST",
      credentials: "include",
      body: JSON.stringify(loginData),
      headers: { "Content-type": "application/json" },
    })
      .then((res) => {
        if (!res.ok) {
          setUserStatus("unauthorized");
          throw new Error("error handleLogin");
        } else {
          return res.json();
        }
      })
      .then((data) => {
        setMessage(data.message);

        return fetch("http://localhost:3000/profile", {
          credentials: "include",
        })
          .then((res) => {
            if (!res.ok) {
              setUserStatus("unauthorized");
              throw new Error("error getting user data");
            } else {
              return res.json();
            }
          })
          .then((data) => {
            navigate("/");
            setUserData(data);
            setUserStatus("authenticated");
          });
      })
      .catch((err) => {
        console.error("handleLogin error: ", err);
      });
  }

  return (
    <div className="auth-page">
      <div className="login-container">
        <div className="login-container-title">
          <p>Log in</p>
        </div>

        <form onSubmit={(e) => handleLogin(e)}>
          <label>
            Email <span>*</span>
          </label>
          <input
            type="email"
            name="email"
            value={loginData.email}
            onChange={(e) => handleSetLoginData(e.target.name, e.target.value)}
          />
          <label>
            Password <span>*</span>
          </label>
          <input
            type="password"
            name="password"
            value={loginData.password}
            onChange={(e) => handleSetLoginData(e.target.name, e.target.value)}
          />
          {message}
          <div className="login-container-buttons">
            <Button
              textColor="#fff"
              bgColor="#C08B7D"
              height="48px"
              width="280px"
              fontSize="16px"
              borderRadius="8px"
              fontFamily="Poppins, sans-serif"
              fontWeight="600"
              type="submit"
            >
              Log in
            </Button>
            <p>Don't have an account yet?</p>

            <Link to="/register" className="auth-link">
              Sign up
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
