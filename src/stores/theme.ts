import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export type ThemeMode = 'light' | 'dark'

export const useThemeStore = defineStore('theme', () => {
  const saved = localStorage.getItem('mithibe-theme') as ThemeMode | null
  const mode = ref<ThemeMode>(saved === 'dark' ? 'dark' : 'light')

  function applyTheme(value: ThemeMode) {
    document.documentElement.setAttribute('data-theme', value)
    localStorage.setItem('mithibe-theme', value)
  }

  function toggle() {
    mode.value = mode.value === 'light' ? 'dark' : 'light'
  }

  watch(mode, (val) => applyTheme(val), { immediate: true })

  return { mode, toggle }
})
