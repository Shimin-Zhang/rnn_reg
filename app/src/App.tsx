import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './components/Home';
import { ModulePage } from './modules/ModulePage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="module/:id" element={<ModulePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
