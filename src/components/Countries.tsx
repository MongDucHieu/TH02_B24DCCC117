import axios from 'axios';
import React, { useState, useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';

interface CountryName {
    common: string;
    official: string;
}
interface Country {
    name: CountryName;
    flags: { png: string; svg: string; alt: string; };
    population: number;
    region: string;
}

const API_URL = 'https://restcountries.com/v3.1/all?fields=name,flags,population,region';

const Countries: React.FC = () => {
    const { countryName } = useParams<{ countryName?: string }>();
    const [countries, setCountries] = useState<Country[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get<Country[]>(API_URL)
            .then(response => {
                setCountries(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching data:', error);
                setLoading(false);
            });
    }, []);

    const filteredCountries = useMemo(() => {
        return countries.filter(country =>
            country.name.common.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [countries, searchTerm]);

    if (loading) return <div>Đang tải dữ liệu quốc gia...</div>;

//---------------------------------------------------------------------------------------------------
    if (countryName) {
        const detailCountry = countries.find(c => c.name.common === countryName);

        if (!detailCountry) {
            return <div>Không tìm thấy quốc gia "{countryName}". <Link to="/">Quay lại</Link></div>;
        }

        return (
            <div>
                <h2>Quốc gia: {detailCountry.name.common}</h2>
                <Link to="/">← Quay lại danh sách</Link>
                <div>
                    <img src={detailCountry.flags.png} alt={`Flag of ${detailCountry.name.common}`} width="150" />
                    <p><strong>Tên chính thức:</strong> {detailCountry.name.official}</p>
                    <p><strong>Dân số:</strong> {detailCountry.population.toLocaleString()}</p>
                    <p><strong>Khu vực:</strong> {detailCountry.region}</p>
                </div>
            </div>
        );
    }

//---------------------------------------------------------------------------------------------------
    return (
        <div>
            <h2>Tra cứu Quốc gia</h2>
            <input
                type="text"
                placeholder="Tìm kiếm theo tên quốc gia..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div style={{ maxHeight: '400px', overflowY: 'scroll', border: '1px solid #ccc', padding: '10px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr>
                            <th>Quốc kì</th>
                            <th>Tên</th>
                            <th>Dân số</th>
                            <th>Khu vực</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredCountries.map(country => (
                            <tr key={country.name.common}>
                                <td><img src={country.flags.png} alt={`Flag of ${country.name.common}`} width="30" /></td>
                                <td><Link to={`/country/${country.name.common}`}>{country.name.common}</Link></td>
                                <td>{country.population.toLocaleString()}</td>
                                <td>{country.region}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Countries;