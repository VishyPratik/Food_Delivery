import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import './index.css'
import App from './App.jsx'
import UserContext from './Component/UserContext.jsx'
import store from "./Component/Stores"
createRoot(document.getElementById('root')).render(
    <Provider store={store}>
  <UserContext>
    <App />
        </UserContext>
    </Provider>
)
