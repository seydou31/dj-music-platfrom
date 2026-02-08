import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "../contexts/AuthContext";
import Header from "./Header";
import Hero from "./Hero";
import MusicStore from "./MusicStore";
import Events from "./Events";
import Artists from "./Artists";
import DjServices from "./DjServices";
import LiveStream from "./LiveStream";
import AdminDashboard from "./AdminDashboard";
import LoginModal from "./LoginModal";
import ProtectedRoute from "./ProtectedRoute";
import Footer from "./Footer";
import "../blocks/app.css";

function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <AuthProvider>
      <div className="app">
        <Header onLoginClick={() => setIsLoginOpen(true)} />
        <main className="app__main">
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/music" element={<MusicStore />} />
            <Route path="/events" element={<Events />} />
            <Route path="/artists" element={<Artists />} />
            <Route path="/dj-services" element={<DjServices />} />
            <Route path="/live" element={<LiveStream />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route path="/checkout/success" element={
              <div className="checkout-success">
                <h2>Payment Successful!</h2>
                <p>Thank you for your purchase. Your download link has been sent to your email.</p>
              </div>
            } />
          </Routes>
        </main>
        <Footer />
        <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
      </div>
    </AuthProvider>
  );
}

export default App;
