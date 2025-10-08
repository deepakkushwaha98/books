
/*
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './Storage/index';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </Provider>
);

*/



import React from "react";
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import store from "./Storage/index.js"

import './index.css';
import { BrowserRouter as Router } from 'react-router-dom';
import { Provider } from 'react-redux';

import App from './App.jsx';
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Router >
      <Provider store={store}>
        <App />
      </Provider>
    </Router>
  </React.StrictMode>
);



