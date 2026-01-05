import './index.css'

import { StrictMode, } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from 'react-hot-toast'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'

import App from './App.jsx'
import { SocketContextProvider } from './Context/SocketContext.jsx'
import store from './Redux/Store.js'


createRoot(document.getElementById('root')).render(
  <>
    <Provider store={store}>
      <BrowserRouter>
        <SocketContextProvider>
            <App />
            <Toaster />
        </SocketContextProvider>
      </BrowserRouter>
    </Provider>
  </>,
)
