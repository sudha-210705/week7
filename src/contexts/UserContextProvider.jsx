import { createContext, useState } from "react";

export const UserContext = createContext();

export default function UserContextProvider({ children }) {

  const [userState, setUserState] = useState({
    name: "ravi",
    age: 20,
    email: "ravi@gmail.com"
  });

  const changeUser = () => {
    setUserState({
      name: "ABC",
      age: 30,
      email: "ABC@gmail.com"
    });
  };

  return (
    <UserContext.Provider value={{ userState, changeUser }}>
      {children}
    </UserContext.Provider>
  );
}
