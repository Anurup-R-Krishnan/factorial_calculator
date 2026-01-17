import React, { useState } from 'react';

function App() {
  const [number, setNumber] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const calculateFactorial = (n) => {
    if (n < 0) return null;
    if (n === 0 || n === 1) return 1;
    let factorial = 1;
    for (let i = 2; i <= n; i++) {
      factorial *= i;
    }
    return factorial;
  };

  const handleCalculate = () => {
    setError('');
    setResult(null);
    
    const num = parseInt(number);
    
    if (isNaN(num)) {
      setError('Please enter a valid number');
      return;
    }
    
    if (num < 0) {
      setError('Factorial is not defined for negative numbers');
      return;
    }
    
    if (num > 170) {
      setError('Number too large (max: 170)');
      return;
    }
    
    const factorial = calculateFactorial(num);
    setResult(factorial);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleCalculate();
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Arial, sans-serif',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '40px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        maxWidth: '500px',
        width: '100%'
      }}>
        <h1 style={{
          textAlign: 'center',
          color: '#667eea',
          marginBottom: '30px',
          fontSize: '32px'
        }}>
          Factorial Calculator
        </h1>
        
        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            marginBottom: '10px',
            color: '#333',
            fontWeight: 'bold'
          }}>
            Enter a number:
          </label>
          <input
            type="number"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter a non-negative integer"
            style={{
              width: '100%',
              padding: '12px',
              fontSize: '16px',
              border: '2px solid #ddd',
              borderRadius: '8px',
              boxSizing: 'border-box',
              transition: 'border-color 0.3s'
            }}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#ddd'}
          />
        </div>

        <button
          onClick={handleCalculate}
          style={{
            width: '100%',
            padding: '14px',
            fontSize: '18px',
            fontWeight: 'bold',
            color: 'white',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            transition: 'transform 0.2s, box-shadow 0.2s',
            marginBottom: '20px'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 10px 20px rgba(102, 126, 234, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }}
        >
          Calculate Factorial
        </button>

        {error && (
          <div style={{
            padding: '15px',
            background: '#fee',
            border: '1px solid #fcc',
            borderRadius: '8px',
            color: '#c33',
            textAlign: 'center'
          }}>
            {error}
          </div>
        )}

        {result !== null && (
          <div style={{
            padding: '20px',
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            borderRadius: '12px',
            textAlign: 'center',
            color: 'white'
          }}>
            <p style={{ margin: '0 0 10px 0', fontSize: '18px' }}>
              Factorial of {number} is:
            </p>
            <p style={{
              margin: 0,
              fontSize: '28px',
              fontWeight: 'bold',
              wordBreak: 'break-all'
            }}>
              {result.toExponential(2)}
            </p>
            <p style={{
              margin: '10px 0 0 0',
              fontSize: '14px',
              opacity: 0.9
            }}>
              {result < 1e15 ? result.toLocaleString() : ''}
            </p>
          </div>
        )}

        <div style={{
          marginTop: '20px',
          padding: '15px',
          background: '#f0f4ff',
          borderRadius: '8px',
          fontSize: '14px',
          color: '#555'
        }}>
          <strong>Note:</strong> Factorial (n!) = n × (n-1) × (n-2) × ... × 2 × 1
        </div>
      </div>
    </div>
  );
}

export default App;