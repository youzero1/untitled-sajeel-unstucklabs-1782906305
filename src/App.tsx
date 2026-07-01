import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<div className="flex items-center justify-center min-h-screen bg-gray-50"><p className="text-gray-400">Loading OAuth App...</p></div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
