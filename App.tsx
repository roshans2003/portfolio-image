
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { PortfolioProvider } from './store/PortfolioContext';
import Layout from './components/Layout';
import Overview from './views/Overview';
import Skills from './views/Skills';
import Projects from './views/Projects';
import Experience from './views/Experience';
import Certifications from './views/Certifications';
import Contact from './views/Contact';

const App: React.FC = () => {
  return (
    <PortfolioProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Overview />} />
          <Route path="skills" element={<Skills />} />
          <Route path="projects" element={<Projects />} />
          <Route path="experience" element={<Experience />} />
          <Route path="certifications" element={<Certifications />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </PortfolioProvider>
  );
};

export default App;
