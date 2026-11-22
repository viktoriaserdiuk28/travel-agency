import { useEffect } from "react";

function UserInfo({ setUserData, userData }) {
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
    <div>
      <p>{userData?.first_name || ""}</p>
      <p>{userData?.last_name || ""}</p>
      <p>{userData?.date_of_birth || ""}</p>
      <p>{userData?.email || ""}</p>
    </div>
  );
}

export default UserInfo;
