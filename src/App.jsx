import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Landing from './pages/Landing';
import CoreServices from './pages/CoreServices';
import Chat from './pages/Chat';
import Pricing from './pages/Pricing';
import Developer from './pages/Developer';
import Customers from './pages/Customers';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/platform/core-services" element={<CoreServices />} />
          <Route path="/solutions/chat" element={<Chat />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/developer" element={<Developer />} />
          <Route path="/resources/customers" element={<Customers />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;