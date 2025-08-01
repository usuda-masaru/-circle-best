import React from 'react';
import styled from 'styled-components';
import Hero from './components/Hero';
import FamilyWelcome from './components/FamilyWelcome';
import Activities from './components/Activities';
import Locations from './components/Locations';
import Contact from './components/Contact';
import GlobalStyles from './styles/GlobalStyles';

const AppContainer = styled.div`
  width: 100%;
  overflow-x: hidden;
`;

function App() {
  return (
    <>
      <GlobalStyles />
      <AppContainer>
        <Hero />
        <FamilyWelcome />
        <Activities />
        <Locations />
        <Contact />
      </AppContainer>
    </>
  );
}

export default App;
