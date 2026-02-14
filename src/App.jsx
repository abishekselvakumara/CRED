import { Routes, Route, Navigate } from "react-router-dom";
import UserList from "./page/UserList";
import React from "react";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/userlist" />} />
      <Route path="/userlist" element={<UserList />} />
    </Routes>
  );
}

export default App;
