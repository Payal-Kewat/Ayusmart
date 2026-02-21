import { createContext, useContext, useReducer } from 'react'

const WishlistContext = createContext(null)

function wishlistReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      if (state.ids.includes(action.id)) return state
      return { ...state, ids: [...state.ids, action.id] }
    case 'REMOVE':
      return { ...state, ids: state.ids.filter(id => id !== action.id) }
    case 'TOGGLE':
      return state.ids.includes(action.id)
        ? { ...state, ids: state.ids.filter(id => id !== action.id) }
        : { ...state, ids: [...state.ids, action.id] }
    default:
      return state
  }
}

export function WishlistProvider({ children }) {
  const [state, dispatch] = useReducer(wishlistReducer, { ids: [] })
  const isInWishlist = (id) => state.ids.includes(id)
  const add = (id) => dispatch({ type: 'ADD', id })
  const remove = (id) => dispatch({ type: 'REMOVE', id })
  const toggle = (id) => dispatch({ type: 'TOGGLE', id })
  const count = state.ids.length

  return (
    <WishlistContext.Provider value={{ ids: state.ids, isInWishlist, add, remove, toggle, count }}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider')
  return ctx
}
