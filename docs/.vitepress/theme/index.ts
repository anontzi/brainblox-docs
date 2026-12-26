import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import './style.css'
import Tabs from './components/Tabs.vue'
import Tab from './components/Tab.vue'
import Fig from './components/Fig.vue'
import Helpful from './components/Helpful.vue'
import HomeHero from './components/HomeHero.vue'
import LangFlag from './components/LangFlag.vue'
import Improve from './components/Improve.vue'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
    'aside-outline-after': () => h(Helpful),
    'nav-bar-content-after': () => h(LangFlag),
    'doc-footer-before': () => h(Improve),
  }),
  enhanceApp({ app }) {
    app.component('Tabs', Tabs)
    app.component('Tab', Tab)
    app.component('Fig', Fig)
    app.component('HomeHero', HomeHero)
  },
}
