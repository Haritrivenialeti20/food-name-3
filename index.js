import { configureStore } from '@reduxjs/toolkit'
import savedReducer from './savedSlice.js'

export const store = configureStore({
  reducer: {
    saved: savedReducer
  }
})

const loadItems = () => {
  try {
    const serialized = localStorage.getItem('foodfacts-saved')
    const saved = serialized ? JSON.parse(serialized) : []
    store.dispatch({ type: 'saved/setItems', payload: saved })
  } catch (e) {
    // ignore
  }
}

store.subscribe(() => {
  try {
    localStorage.setItem('foodfacts-saved', JSON.stringify(store.getState().saved.items))
  } catch (e) {
    // ignore
  }
})

loadItems()

