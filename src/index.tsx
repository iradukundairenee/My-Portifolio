import React from 'react';
import ReactDOM from 'react-dom/client';
import './assets/styles/main.scss';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('The root element was not found.');

const root = ReactDOM.createRoot(rootElement);
root.render(<App />);
