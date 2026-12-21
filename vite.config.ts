import { defineConfig } from 'vite'
export default defineConfig({
  base: './',
  plugins: [{
    name: 'production-csp',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler: (html) => html.replace('<!-- PRODUCTION_CSP -->',
        '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'self\'; style-src \'self\'; img-src \'self\' data:; connect-src \'self\'; object-src \'none\'; base-uri \'none\'; form-action \'none\'">')
    }
  }]
})
