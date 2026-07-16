import { useState } from "react";

import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import LoginForm from "./LoginForm";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="app">
      {!isLoggedIn ? (
        <LoginForm onLogin={() => setIsLoggedIn(true)} />
      ) : (
        <>
        
          <TaskForm />
          <TaskList />
        </>
      )}
    </div>
  );
}

export default App;