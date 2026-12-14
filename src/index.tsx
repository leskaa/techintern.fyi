import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';

ReactDOM.render(<App />, document.getElementById('root'));

// Remove any worker left behind by the old build.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.ready.then(registration => registration.unregister());
}
