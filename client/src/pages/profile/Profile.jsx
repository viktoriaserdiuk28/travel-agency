import AddTour from "../tour/AddTour";

import UserInfo from "./UserInfo";
import Button from "../../components/common/Button";
import { useNavigate } from "react-router-dom";
import "./profile.css";

function Profile({
  setInitialTours,
  setUserData,
  userData,
  setUserStatus,
}) {
  const navigate = useNavigate();

  function handleLogout() {
    fetch("http://localhost:3000/logout", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("handleLogout error");
        } else {
          navigate("/");
          setUserData(null);
          setUserStatus("unauthorized");
          return res.json();
        }
      })
      .catch((err) => {
        console.error("error: ", err);
      });
  }

  return (
    <div className="profile-container">
      <UserInfo setUserData={setUserData} userData={userData} />
      <AddTour setInitialTours={setInitialTours} />
     
      <Button
        textColor="#000"
        bgColor="#c08b7d"
        height="40px"
        width="200px"
        borderRadius="20px"
        fontWeight="600"
        onClick={handleLogout}
      >
        Log out
      </Button>
    </div>
  );
}

export default Profile;
