import { Routes, Route, useParams } from 'react-router-dom';
import Layout from './components/Layout';
import MovieDetailPage from './pages/MovieDetailPage';
import FavoritesPage from './pages/FavoritesPage';
import HistoryPage from './pages/HistoryPage';
import NotFoundPage from './pages/NotFoundPage';

function MovieDetailRoute() {
  const { id } = useParams<{ id: string }>();
  return <MovieDetailPage key={id} />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route path="movie/:id" element={<MovieDetailRoute />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="history" element={<HistoryPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
