import axios from 'axios';
import React, { useState, useEffect } from 'react';

// Định nghĩa Interfaces ngay trong file
interface ExchangeRateResponse {
  base_code: string;
  rates: { [key: string]: number };
}

const Currency: React.FC = () => {
  const [baseCurrency, setBaseCurrency] = useState('USD');
  const [amount, setAmount] = useState(1);
  const [rates, setRates] = useState<{[key: string]: number}>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const API_URL = `https://open.er-api.com/v6/latest/${baseCurrency}`;
    axios.get<ExchangeRateResponse>(API_URL)
      .then(response => {
        setRates(response.data.rates);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching rates:', error);
        setLoading(false);
        setRates({}); // Xóa tỉ giá cũ nếu lỗi
      });
  }, [baseCurrency]);

  const currencyOptions = Object.keys(rates).sort();

  return (
    <div>
      <h2>💵 Quy đổi Tỉ giá Tiền tệ</h2>
      <div>
        <label htmlFor="amount">Số tiền:</label>
        <input
          id="amount"
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          min="0"
          style={{ width: '80px', margin: '0 10px' }}
        />
        <select value={baseCurrency} onChange={(e) => setBaseCurrency(e.target.value)} disabled={loading}>
          {currencyOptions.map(code => (
            <option key={code} value={code}>{code}</option>
          ))}
        </select>
      </div>

      <h3 style={{ marginTop: '20px' }}>Tỉ giá quy đổi:</h3>
      {loading && <p>Đang tải tỉ giá...</p>}
      {!loading && (
        <div style={{ maxHeight: '300px', overflowY: 'scroll', border: '1px solid #eee', padding: '10px' }}>
          <ul>
            {currencyOptions.map(code => (
              <li key={code} style={{ marginBottom: '5px' }}>
                **{code}:** **{(amount * rates[code]).toFixed(4)}**
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Currency;