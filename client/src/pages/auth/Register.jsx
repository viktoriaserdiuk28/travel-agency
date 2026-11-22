import Button from "../../components/common/Button";
import { Link, useNavigate } from "react-router-dom";
import "./auth.css";
import { useState } from "react";
function Register({ setUserStatus, setUserData }) {
  const [registerData, setRegisterData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    date_of_birth: "",
    password: "",
  });
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();
  function handleSetRegisterData(name, value) {
    setRegisterData({ ...registerData, [name]: value });
  }

  function handleRegisterNewUser(e) {
    e.preventDefault();
    fetch("http://localhost:3000/register", {
      method: "POST",
      body: JSON.stringify({
        ...registerData,
        date_of_birth: registerData.date_of_birth || null,
      }),
      headers: { "Content-type": "application/json" },
      credentials: "include",
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Registration error");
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
        setUserStatus("unauthorized");
        console.error("fetch register error: ", err);
      });
  }

  return (
    <div className="auth-page">
      <div className="register-container">
        <div className="register-container-title">
          <p>Sign Up</p>
        </div>

        <form onSubmit={(e) => handleRegisterNewUser(e)}>
          <label>
            First name <span>*</span>
          </label>
          <input
            type="text"
            name="first_name"
            value={registerData.first_name}
            onChange={(e) =>
              handleSetRegisterData(e.target.name, e.target.value)
            }
          />
          <label>
            Last name <span>*</span>
          </label>
          <input
            type="text"
            name="last_name"
            value={registerData.last_name}
            onChange={(e) =>
              handleSetRegisterData(e.target.name, e.target.value)
            }
          />
          <label>
            Email <span>*</span>
          </label>
          <input
            type="email"
            name="email"
            value={registerData.email}
            onChange={(e) =>
              handleSetRegisterData(e.target.name, e.target.value)
            }
          />
          <label>Date of birth</label>
          <input
            type="date"
            name="date_of_birth"
            value={registerData.date_of_birth}
            onChange={(e) =>
              handleSetRegisterData(e.target.name, e.target.value)
            }
          />
          <label>
            Password <span>*</span>
          </label>
          <input
            type="password"
            name="password"
            value={registerData.password}
            onChange={(e) =>
              handleSetRegisterData(e.target.name, e.target.value)
            }
          />
          {message}
          <div className="register-container-buttons">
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
              Sign up
            </Button>
            <p>Already have an account?</p>

            <Link to="/login" className="auth-link">
              Log in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Register;
