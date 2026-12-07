import { useState } from "react";
import { BrowserRoute, Route } from "react-router-dom";
import ChatBox from "./pages/ChatBox/ChatBox";

function App() {
  return (
    <>
      <BrowserRoute>
        <Route path="/" element={<ChatBox />}></Route>
      </BrowserRoute>
    </>
  );
}

export default App;
