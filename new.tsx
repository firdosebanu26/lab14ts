import { useState } from "react";

function UserStatus() {
  const [isOnline, setIsOnline] = useState<boolean>(false);

  return (
    <div>
      <h2>Status: {isOnline ? "Online" : "Offline"}</h2>
      <button onClick={() => setIsOnline(!isOnline)}>
        Toggle Status
      </button>
    </div>
  );
}

export default UserStatus;