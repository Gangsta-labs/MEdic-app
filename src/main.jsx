import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// App entry: hydrate <div id="root"> with the React tree
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

