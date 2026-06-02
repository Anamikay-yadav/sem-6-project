import React, { useState } from 'react';

export default function PredictPanel(){
  const [traffic, setTraffic] = useState(5);
  const [crime, setCrime] = useState(3);
  const [time, setTime] = useState(12);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function callPredict(){
    setLoading(true);
    try{
      const resp = await fetch('/api/predict', {
        method: 'POST',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({ traffic_density: Number(traffic), crime_rate: Number(crime), time_of_day: Number(time) })
      });
      const data = await resp.json();
      setResult(data);
    }catch(e){
      setResult({ error: 'Request failed (is backend running?)' });
    }finally{
      setLoading(false);
    }
  }

  return (
    <div className="predict-panel">
      <h2>Safest Route Predictor (ML)</h2>
      <label>Traffic density (0-10): <input type="range" min="0" max="10" value={traffic} onChange={e=>setTraffic(e.target.value)} /></label>
      <div>Value: {traffic}</div>

      <label>Crime rate (0-10): <input type="range" min="0" max="10" value={crime} onChange={e=>setCrime(e.target.value)} /></label>
      <div>Value: {crime}</div>

      <label>Time of day (0-23): <input type="number" min="0" max="23" value={time} onChange={e=>setTime(e.target.value)} /></label>

      <button onClick={callPredict} disabled={loading}>{loading ? 'Predicting...' : 'Predict Safest Route'}</button>

      <div className="result">
        {result ? (
          result.error ? <div className="error">{result.error}</div> :
          <div>
            <p>Safety score: <strong>{result.safety_score.toFixed(3)}</strong></p>
            <p>Recommended route: <strong>{result.recommendation}</strong></p>
          </div>
        ) : <p>Enter inputs and press Predict.</p>}
      </div>
    </div>
  );
}
