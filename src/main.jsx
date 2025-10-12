import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from '../podcast-app/public/App.jsx'

/**
 * Entry point of the React application.
 *
 * Renders the root {@link App} component inside a React StrictMode wrapper.
 * The StrictMode helps detect potential problems in the application during development.
 *
 * @fileoverview Initializes and mounts the React application to the DOM.
 *
 * @example
 * // This file is executed automatically by Vite when the app starts.
 * createRoot(document.getElementById('root')).render(
 *   <StrictMode>
 *     <App />
 *   </StrictMode>
 * );
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
