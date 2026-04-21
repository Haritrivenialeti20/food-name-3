import { createSlice } from '@reduxjs/toolkit'

const loadFromStorage = () => {
  try {
    const serialized = localStorage.getItem('foodfacts-saved')
    if (serialized === null) {
      return []
    }
    return JSON.parse(serialized)
  } catch (e) {
    return []
  }
}

const savedSlice = createSlice({
  name: 'saved',
  initialState: {
    items: loadFromStorage()
  },
  reducers: {
    addItem: (state, action) => {
      const exists = state.items.find(item => item.id === action.payload.id)
      if (!exists) {
        state.items.push(action.payload)
      }
    },
    removeItem: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload.id)
    }
  }
})

export const { addItem, removeItem } = savedSlice.actions
export default savedSlice.reducer

