import React, { useState } from "react";
import styled from "styled-components";
import bg from "./img/bg.png";
import { MainLayout } from "./styles/Layouts";
import Navigation from "./Components/Navigation/Navigation";
import Home from "./Components/Home/Home";
import MentalWellness from "./Components/MentalWellness/MentalWellness";
import SymptomAnalysis from "./Components/SymptomAnalysis/SymptomAnalysis";
import ConsultDoctor from "./Components/ConsultDoctor/ConsultDoctor";
import Login from "./Components/Auth/Login";
import Signup from "./Components/Auth/Signup";
import { GlobalProvider, useGlobalContext } from "./context/globalContext";
import "./index.css";

function AppContent() {
  const { currentUser, authLoading } = useGlobalContext();
  const [active, setActive] = useState(1);
  const [authView, setAuthView] = useState("login");

  const updateActive = (activeState) => {
    setActive(activeState);
  };

  const displayData = () => {
    switch (active) {
      case 1:
        return <Home updateActive={updateActive} />;
      case 2:
        return <SymptomAnalysis updateActive={updateActive} />;
      case 3:
        return <MentalWellness updateActive={updateActive} />;
      case 4:
        return <ConsultDoctor updateActive={updateActive} />;
      default:
        return <Home />;
    }
  };

  if (authLoading) {
    return (
      <LoadingWrapper>
        <div className="spinner" />
        <p>Checking your session...</p>
      </LoadingWrapper>
    );
  }

  if (!currentUser) {
    return (
      <MainLayout>
        <main>
          {authView === "login" ? (
            <Login onSwitchToSignup={() => setAuthView("signup")} />
          ) : (
            <Signup onSwitchToLogin={() => setAuthView("login")} />
          )}
        </main>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Navigation active={active} setActive={setActive} />
      <main>{displayData()}</main>
    </MainLayout>
  );
}

function App() {
  return (
    <AppStyled bg={bg} className="App">
      <GlobalProvider>
        <AppContent />
      </GlobalProvider>
    </AppStyled>
  );
}

const AppStyled = styled.div`
  height: 100vh;
  background-image: url(${(props) => props.bg});
  position: relative;
  main {
    flex: 1;
    background: rgba(252, 246, 249, 0.78);
    border: 3px solid #ffffff;
    backdrop-filter: blur(4.5px);
    border-radius: 32px;
    overflow-x: hidden;
    &::-webkit-scrollbar {
      width: 0;
    }
  }
`;

const LoadingWrapper = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  color: rgba(34, 34, 96, 0.9);

  .spinner {
    width: 42px;
    height: 42px;
    border-radius: 999px;
    border: 4px solid rgba(236, 72, 153, 0.25);
    border-top-color: #7c3aed;
    animation: spin 0.9s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

export default App;
