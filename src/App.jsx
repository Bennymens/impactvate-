import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import ContactUs from './pages/ContactUs';
import Service from './pages/Service';
import News from './pages/News';
import Partnership from './pages/Partnership';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<ContactUs />} />
          <Route path="service" element={<Service />} />
          <Route path="news" element={<News />} />
          <Route path="partnership" element={<Partnership />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
