import { useState } from "react";
import "./App.css";
import ThemeContext from "./context/ThemeContext";
import UserContext from "./context/UserContext";
import NavBar from "./components/NavBar";
import Content from "./components/Content";
import UserProfile from "./components/UserProfile";

function App() {
  const [theme, setTheme] = useState("light");
  const [currentUser, setCurrentUser] = useState({username: ''});

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  const logIn = (username: string) => setCurrentUser(prev => ({...prev, username}));

  const logOut = () => setCurrentUser({username: ''});

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <UserContext.Provider value={{currentUser, logIn, logOut}}>
        <NavBar />
        <h1>Context API</h1>

        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ullam rerum
          magnam, enim impedit excepturi voluptate perferendis vero suscipit,
          maxime sint beatae quasi inventore nobis ipsum autem. Quis animi sunt
          suscipit?
        </p>

        <Content />
        <UserProfile/>
      </UserContext.Provider>
    </ThemeContext.Provider>
  );
}

export default App;