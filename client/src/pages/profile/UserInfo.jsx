import { useEffect } from "react";
import Button from "../../components/common/Button";

function UserInfo({ setUserData, userData }) {
  function handleInProgress() {
    alert("In development");
  }

  useEffect(() => {
    fetch("http://localhost:3000/profile", { credentials: "include" })
      .then((res) => {
        if (!res.ok) {
          throw new Error("error getting user data");
        } else {
          return res.json();
        }
      })
      .then((data) => setUserData(data))
      .catch((err) => {
        console.error("getUser error: ", err);
      });
  }, [setUserData]);
  return (
    <div className="user-info-container">
      <div className="user-info">
        <p>Personal information</p>

        <label>Name: </label>
        <input value={userData?.first_name || ""} />
        <label>Last name: </label>
        <input value={userData?.last_name || ""} />
        <label>Email: </label>
        <input value={userData?.email || ""} />

        <label>Date of birth: </label>
        <input value={userData?.date_of_birth || ""} />
        <div className="user-info-buttons">
          <Button
            height="40px"
            width="170px"
            fontSize="16px"
            borderRadius="8px"
            fontWeight="600"
            bgColor="#5384c0"
            textColor="#000"
            type="submit"
            onClick={handleInProgress}
          >
            Save changes
          </Button>
          <Button
            height="40px"
            width="210px"
            fontSize="16px"
            borderRadius="8px"
            fontWeight="600"
            bgColor="#358B7D"
            textColor="#000"
            type="submit"
            onClick={handleInProgress}
          >
            Change my password
          </Button>
        </div>
      </div>
    </div>
  );
}

export default UserInfo;
