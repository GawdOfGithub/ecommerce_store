import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { store } from './store.js'
import { saveToStorage } from './utils/storageUtils.js'

store.subscribe(()=>
{
  saveToStorage('cart',store.getState().cart)
})
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* 2. Wrap the App in the Provider */}
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)