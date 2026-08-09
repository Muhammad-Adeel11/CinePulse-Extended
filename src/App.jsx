import { useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import FavoritesPage from './pages/Favorites/FavoritesPage';

function App() {
  const [page, setPage] = useState('home'); // 'home' | 'favorites'

  return (
    <>
      <Navbar currentPage={page} onNavigate={setPage} />
      {page === 'home' ? <Home /> : <FavoritesPage />}
      <Footer />
    </>
  );
}

export default App;
