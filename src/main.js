import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'
// Fonts are served from this site (not Google Fonts), so no visitor data goes to a third party.
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/poppins/500.css'
import '@fontsource/poppins/600.css'
import '@fontsource/poppins/700.css'
import '@fontsource/playfair-display/600.css'
import '@fontsource/playfair-display/700.css'
import '@fontsource/playfair-display/700-italic.css'
import './index.css'

createApp(App).use(router).mount('#root')
