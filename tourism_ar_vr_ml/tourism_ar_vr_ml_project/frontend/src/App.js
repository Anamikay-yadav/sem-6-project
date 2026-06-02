import React from 'react';
import ARVRScene from './components/ARVRScene';
import PredictPanel from './components/PredictPanel';

export default function App(){
  return (
    <div className="app">
      <header>
        <h1>Tourism AR/VR + ML Demo</h1>
      </header>
      <main>
        <section className="left">
          <ARVRScene />
        </section>
        <section className="right">
          <PredictPanel />
        </section>
      </main>
      <footer>
        <small>Demo project — AR/VR scene (A-Frame & model-viewer) + ML prediction backend</small>
      </footer>
    </div>
  );
}
