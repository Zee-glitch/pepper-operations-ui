import React from 'react';
import Header from './Header';
import HeroSection from './HeroSection';
// We are plugging the inventory module back in!
import InventoryManagement from './InventoryManagement';

function App() {
  return (
    <div className="App" style={{ backgroundColor: '#f4f4f5', minHeight: '100vh', padding: '20px' }}>
      <Header />
      <HeroSection />
      
      <div style={{ marginTop: '40px' }}>
        <InventoryManagement />
      </div>
    </div>
  );
}

export default App;