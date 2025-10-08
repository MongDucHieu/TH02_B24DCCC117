import axios from 'axios';
import React, { useState, useEffect } from 'react';
import type { FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom';

const API_KEY = 'thewdb';
const API_BASE_URL = 'https://www.omdbapi.com/';

// Định nghĩa Interfaces ngay trong file
interface SearchResult {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}

interface SearchResponse {
  Search: SearchResult[];
  totalResults: string;
  Response: "True" | "False";
  Error?: string;
}

interface MovieDetail {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Plot: string;
  Poster: string;
  imdbID: string;
}

const Movies: React.FC = () => {
  const { imdbID } = useParams<{ imdbID?: string }>(); // Lấy tham số từ Router
  const [searchTerm, setSearchTerm] = useState('');
  const [movies, setMovies] = useState<SearchResult[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // --- LOGIC LẤY THÔNG TIN CHI TIẾT ---
  const [detail, setDetail] = useState<MovieDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);

  useEffect(() => {
    if (imdbID) {
      setDetailLoading(true);
      const API_DETAIL_URL = `${API_BASE_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`;
      axios.get<MovieDetail>(API_DETAIL_URL)
        .then(response => {
          setDetail(response.data);
          setDetailLoading(false);
        })
        .catch(err => {
          console.error('Fetch detail error:', err);
          setDetailLoading(false);
          setDetail(null);
        });
    } else {
      setDetail(null);
    }
  }, [imdbID]);

  // --- LOGIC TÌM KIẾM DANH SÁCH ---
  const fetchMovies = (search: string) => {
    if (!search) return;
    setLoading(true);
    setError('');
    axios.get<SearchResponse>(`${API_BASE_URL}?apikey=${API_KEY}&s=${search}`)
      .then(response => {
        if (response.data.Response === 'True') {
          setMovies(response.data.Search);
          setError('');
        } else {
          setMovies([]);
          setError(response.data.Error || 'Không tìm thấy phim.');
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Fetch error:', err);
        setError('Đã xảy ra lỗi khi gọi API.');
        setLoading(false);
      });
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    fetchMovies(searchTerm);
  };

  // --- LOGIC HIỂN THỊ CHI TIẾT ---
  if (imdbID) {
    if (detailLoading) return <div>Đang tải chi tiết phim...</div>;
    if (!detail) return <div>Không tìm thấy chi tiết phim này. <Link to="/movies">Quay lại tìm kiếm</Link></div>;

    return (
      <div style={{ display: 'flex', gap: '20px' }}>
        <div>
          <h2>🎬 Chi tiết Phim: {detail.Title} ({detail.Year})</h2>
          <Link to="/movies">← Quay lại tìm kiếm</Link>
          <p><strong>IMDB ID:</strong> {detail.imdbID}</p>
          <p><strong>Ngày phát hành:</strong> {detail.Released}</p>
          <p><strong>Thể loại:</strong> {detail.Genre}</p>
          <p><strong>Đánh giá:</strong> {detail.Rated}</p>
          <p><strong>Thời lượng:</strong> {detail.Runtime}</p>
          <p><strong>Tóm tắt:</strong> {detail.Plot}</p>
        </div>
        <img src={detail.Poster} alt={detail.Title} style={{ maxHeight: '350px' }} />
      </div>
    );
  }

  // --- LOGIC HIỂN THỊ TÌM KIẾM DANH SÁCH ---
  return (
    <div>
      <h2>🎬 Ứng dụng Tìm kiếm Phim</h2>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Nhập tên phim..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit" disabled={loading}>Tìm kiếm</button>
      </form>

      {loading && <p>Đang tìm kiếm...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginTop: '20px' }}>
        {movies.map(movie => (
          <div key={movie.imdbID} style={{ border: '1px solid #ccc', padding: '10px', width: '200px' }}>
            <img src={movie.Poster} alt={movie.Title} style={{ width: '100%', height: 'auto' }} />
            <p style={{ fontWeight: 'bold' }}>
              <Link to={`/movie/${movie.imdbID}`}>{movie.Title}</Link>
            </p>
            <p>Năm: {movie.Year}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Movies;