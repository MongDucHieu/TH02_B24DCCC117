import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Countries from './components/Countries';
import Currency from './components/Currency';
import Movies from './components/Movies';

const App: React.FC = () => {
    return (
        <Router>
            <nav style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>
                <Link to="/" style={{ marginRight: '15px' }}>Bài 1: Tra cứu Quốc gia</Link>
                <Link to="/currency" style={{ marginRight: '15px' }}>Bài 2: Quy đổi Tỉ giá</Link>
                <Link to="/movies" style={{ marginRight: '15px' }}>Bài 3: Tìm kiếm Phim</Link>
            </nav>
            <div style={{ padding: '20px' }}>
                <Routes>
                    {/*Bài 1:*/}
                    <Route path="/" element={<Countries />} />
                    <Route path="/country/:countryName" element={<Countries />} />
                    {/*Bài 2:*/}
                    <Route path="/currency" element={<Currency />} />
                    {/*Bài 3:*/}
                    <Route path="/movies" element={<Movies />} />
                    <Route path="/movie/:imdbID" element={<Movies />} />
                </Routes>
            </div>
        </Router>
    );
};

export default App;