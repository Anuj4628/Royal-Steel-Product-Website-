import Navbar from './components/navigation/Navbar';
import Footer from './components/layout/Footer';
import FloatingContactButtons from './components/common/FloatingContactButtons';
import Home from './pages/Home/Home';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-royal-black">
      <Navbar />
      <div className="flex-1">
        <Home />
      </div>
      <Footer />
      <FloatingContactButtons />
    </div>
  );
}
