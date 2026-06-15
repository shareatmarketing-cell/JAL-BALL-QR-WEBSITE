import Navbar from './components/Navbar';
import Home from './components/Home';
import Hero from './components/Hero';
import USPGrid from './components/USPGrid';
import NutritionFacts from './components/NutritionFacts';
import Footer from './components/Footer';
import { Router, Route } from './router';

function App() {
  return (
    <Router>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar />
      <main id="main-content" style={{ minHeight: '100vh', backgroundColor: 'var(--brand-cream)' }}>
        <Route path="/">
          <Home />
        </Route>
        <Route path="/mint">
          <Hero />
          <USPGrid />
          <NutritionFacts />
        </Route>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
