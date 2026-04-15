import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { NavigationBar } from './components/NavigationBar';
import { Home } from './pages/Home';
import { SettingPage } from './pages/Setting';
import { SettingValues } from './utils/types';

const App: React.FC = () => {
  const [setting, setSetting] = useState<SettingValues>({
    addValue: 10,
    subtractValue: 5,
    divisionValue: 2,
  });

  return (
    <Router>
      <NavigationBar />
      <Routes>
        <Route path="/" element={<Home setting={setting} />} />
        <Route path="/setting" element={<SettingPage setting={setting} onSave={setSetting} />} />
      </Routes>
    </Router>
  );
};

export default App;
