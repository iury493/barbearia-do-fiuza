import { create } from 'zustand'
export const useAuthStore = create((set) => ({
  token: localStorage.getItem('fiuza_token') || null,
  user: JSON.parse(localStorage.getItem('fiuza_user') || 'null'),
  login: (token, user) => {
    localStorage.setItem('fiuza_token', token)
    localStorage.setItem('fiuza_user', JSON.stringify(user))
    set({ token, user })
  },
  logout: () => {
    localStorage.removeItem('fiuza_token')
    localStorage.removeItem('fiuza_user')
    set({ token: null, user: null })
  }
}))
