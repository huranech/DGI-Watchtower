import { useState } from 'react';

// styles
import './MainPage.css';

const MainPage = () => {
  const [watchlist] = useState([
    { ticker: 'KO', price: '60.25', yield: '3.1%', health: 'Alta' },
    { ticker: 'JNJ', price: '155.10', yield: '2.9%', health: 'Media' },
    { ticker: 'MSFT', price: '410.50', yield: '0.7%', health: 'Alta' },
  ]);

  return (
    <div className="radar-container">
      <h1 className="radar-title">🛰️ Radar de Inversión</h1>
      <p className="radar-description">
        Escaneando el mercado en busca de dividendos crecientes y salud financiera.
      </p>
      
      <table className="radar-table">
        <thead>
          <tr>
            <th>Ticker</th>
            <th>Precio</th>
            <th>Dividend Yield</th>
            <th>Salud DGI</th>
          </tr>
        </thead>
        <tbody>
          {watchlist.map((stock) => (
            <tr key={stock.ticker}>
              <td className="ticker-name">{stock.ticker}</td>
              <td>${stock.price}</td>
              <td className="yield-value">{stock.yield}</td>
              <td>
                <span className={`badge health-${stock.health.toLowerCase()}`}>
                  {stock.health}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MainPage;