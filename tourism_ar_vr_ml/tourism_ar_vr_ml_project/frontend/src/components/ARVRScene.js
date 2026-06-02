import React, { useRef } from 'react';

/*
AR/VR Scene component using A-Frame for VR in desktop and <model-viewer> for AR-capable mobiles.
- A-Frame provides a basic VR scene you can view in a desktop browser or an HMD.
- <model-viewer> provides AR viewing on supported mobile devices (tap the AR icon).
*/

export default function ARVRScene(){
  return (
    <div className="arvr-container">
      <h2>Interactive AR / VR Preview</h2>

      <div className="vr-scene">
        <a-scene embedded>
          <a-box position="-1 0.5 -3" rotation="0 45 0" depth="0.5" height="0.5" width="0.5" 
                 material="color: #4CC3D9"></a-box>
          <a-sphere position="0 1.25 -5" radius="1.25" material="color: #EF2D5E"></a-sphere>
          <a-cylinder position="1 0.75 -3" radius="0.5" height="1.5" material="color: #FFC65D"></a-cylinder>
          <a-plane rotation="-90 0 0" width="30" height="30" color="#7BC8A4"></a-plane>
          <a-sky color="#ECECEC"></a-sky>
        </a-scene>
      </div>

      <div className="ar-model">
        <h3>AR model (tap the AR button on supported mobiles)</h3>
        <model-viewer src="https://modelviewer.dev/shared-assets/models/Astronaut.glb" alt="3D model" 
                      ar ar-modes="webxr scene-viewer quick-look" camera-controls auto-rotate style={{width:'100%', height:'320px'}}></model-viewer>
      </div>
    </div>
  );
}
