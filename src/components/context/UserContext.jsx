import { createContext, useState } from "react";

const UserContext = createContext();

const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const refreshToken = async () => {
    const request = await fetch(import.meta.env.VITE_BASE_URL + "refresh-token", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: user.email
      })
    });
    const resBody = await request.json();
    setUser({
      ...user,
      accessToken: resBody.accessToken
    });

  };

  return (
    <UserContext.Provider value={{ user, setUser, refreshToken }}>
      {children}
    </UserContext.Provider>
  );
};


export { UserContext, UserContextProvider }

