import React, { useEffect, useState } from "react";
import { Container, Button, Segment } from "semantic-ui-react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FeaturedArticles from "../components/FeaturedArticles";
import Tutorials from "../components/Tutorials";
import GPTAssistant from "../components/GPTAssistant";
import { useNavigate } from "react-router-dom"; // ✅ Add navigation

export default function Home() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <>
      <Header />

      <Container style={{ marginTop: "2em", marginBottom: "2em" }}>
        {user && (
          <div style={{ textAlign: "center", marginBottom: "2em" }}>
            <h3>Welcome, {user.email}</h3>
          </div>
        )}

        {/* ✅ Subscription Plans Button */}
        <Segment textAlign="center" style={{ marginBottom: "2em" }}>
          <h2>Upgrade Your Experience</h2>
          <p>Get access to premium features with a subscription plan.</p>
          <Button color="blue" onClick={() => navigate("/plans")}>
            View Subscription Plans
          </Button>
        </Segment>

        <FeaturedArticles />
        <div style={{ textAlign: "center", margin: "1em" }}>
          <Button primary>See all articles</Button>
        </div>

        <Tutorials />
        <div style={{ textAlign: "center", margin: "1em" }}>
          <Button primary>See all tutorials</Button>
        </div>

        {/* ✅ GPT Assistant Section */}
        <GPTAssistant />
      </Container>

      <Footer />
    </>
  );
}
