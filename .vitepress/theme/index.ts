import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import './custom.scss'

export default {
  extends: DefaultTheme,
  Layout,
} satisfies Theme
