
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PageGame from '../pages/PageGame'

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<PageGame />} />
          
            </Routes>
        </BrowserRouter>
    );
}