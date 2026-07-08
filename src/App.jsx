import React from 'react';
import GlobalStyles from './components/GlobalStyles';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Journey from './pages/Journey';
import Achievements from './pages/Achievements';
import Goals from './pages/Goals';
 
function App() {
  return (
    <div className="ascent min-h-screen font-sans selection:bg-signal antialiased">
      <GlobalStyles />
      <Navbar />
      <main>
        <section id="home">
          <Home />
        </section>
        <section id="journey" className="border-t border-hair">
          <Journey />
        </section>
        <section id="achievements" className="border-t border-hair">
          <Achievements />
        </section>
        <section id="goals" className="border-t border-hair">
          <Goals />
        </section>
      </main>
      <Footer />
    </div>
  );
}
 
export default App;
