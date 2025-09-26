import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import PostForm from "./pages/PostForm";
import FindQuestions from "./pages/FindQuestions";
import GPTAssistant from "./components/GPTAssistant";
import Plans from "./pages/Plans";
import PaymentPage from "./pages/PaymentPage";
import { auth } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return <div style={{ textAlign: "center", marginTop: "2em" }}>Loading...</div>;
  }

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={!user ? <Login /> : <Navigate to="/" replace />} />
        <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/" replace />} />

        {/* Private Routes */}
        <Route path="/" element={user ? <Home /> : <Navigate to="/login" replace />} />
        <Route path="/home" element={user ? <Home /> : <Navigate to="/login" replace />} />
        <Route path="/assistant" element={user ? <GPTAssistant /> : <Navigate to="/login" replace />} />
        <Route path="/plans" element={user ? <Plans /> : <Navigate to="/login" replace />} />
        <Route path="/payment" element={user ? <PaymentPage /> : <Navigate to="/login" replace />} />
        <Route path="/postform" element={user ? <PostForm /> : <Navigate to="/login" replace />} />
        <Route path="/find-questions" element={user ? <FindQuestions /> : <Navigate to="/login" replace />} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to={user ? "/" : "/login"} replace />} />
      </Routes>
    </Router>
  );
}

export default App;
