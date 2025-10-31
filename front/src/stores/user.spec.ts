import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useUserStore } from './user'

describe('User Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  afterEach(() => {
    localStorage.clear()
  })

  it('should be defined', () => {
    const store = useUserStore()
    expect(store).toBeDefined()
  })

  it('should set username when login is called', () => {
    const store = useUserStore()
    const testUsername = 'TestUser'

    store.login(testUsername)

    expect(store.username).toBe(testUsername)
    expect(store.isLoggedIn).toBe(true)
  })

  it('should clear username when logout is called', () => {
    const store = useUserStore()

    store.login('TestUser')
    store.logout()

    expect(store.username).toBe('')
    expect(store.isLoggedIn).toBe(false)
  })

  it('should persist username to localStorage', () => {
    const store = useUserStore()
    const testUsername = 'JohnDoe'

    store.login(testUsername)

    const stored = localStorage.getItem('chat_username')
    expect(stored).toBe(testUsername)

    store.logout()
    expect(localStorage.getItem('chat_username')).toBeNull()
  })

  it('should load username from localStorage if exists', () => {
    localStorage.setItem('chat_username', 'StoredUser')

    const store = useUserStore()
    store.loadFromStorage()

    expect(store.username).toBe('StoredUser')
    expect(store.isLoggedIn).toBe(true)
  })
})
