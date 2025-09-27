import { defineStore } from 'pinia'
import { supabase } from '../lib/supabaseClient'

export const useAuthStore = defineStore('user', {
  state: () => ({
    user: null,
    loading: false
  }),
  actions: {
    async login() {
      this.loading = true
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin
        }
      })
      if (error) console.error('Erreur login:', error)
      this.loading = false
    },

    async fetchUser() {
      const { data } = await supabase.auth.getUser()
      this.user = data.user
    },

    async logout() {
      await supabase.auth.signOut()
      this.user = null
    }
  }
})
