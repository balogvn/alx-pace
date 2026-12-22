// Bundles the preview into one page: today's Pace components and the new ones, styles and fonts inside it.
import { createRequire } from 'node:module'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
const here = fileURLToPath(new URL('./', import.meta.url)), live = fileURLToPath(new URL('../live/', import.meta.url)), now = fileURLToPath(new URL('../now/', import.meta.url))
const require = createRequire(live + 'package.json')
const load = (name) => import(pathToFileURL(require.resolve(name)).href)
const { build } = await import(pathToFileURL(live + 'node_modules/vite/dist/node/index.js').href)
const react = (await load('@vitejs/plugin-react')).default, tailwind = (await load('tailwindcss')).default, prefix = (await load('autoprefixer')).default
const theme = (await import(pathToFileURL(live + 'tailwind.config.js').href)).default
const used = ['CurrentFocusCard', 'LessonRow', 'GradedBadge', 'SteadyText', 'WeekAccordion', 'MilestoneCelebration', 'Medal', 'Burst', 'PaceStatusCard', 'GameRow', 'CleanSheetRow', 'SelectXiRow', 'CleanSheetArt', 'SelectXiArt']
let still = 0
await build({
  root: here + 'page', configFile: false, logLevel: 'warn', base: './',
  define: { __SIZE__: JSON.stringify('All of it adds about 4 KB to Pace’s first download, around 2%.') },
  resolve: { alias: [{ find: /^@\//, replacement: live + 'src/' }, { find: /^@now\//, replacement: now + 'src/' }, ...['react', 'react-dom', 'lucide-react'].map((m) => ({ find: new RegExp(`^${m}(/|$)`), replacement: `${live}node_modules/${m}$1` }))] },
  plugins: [{ name: 'nothing-is-posted', enforce: 'pre', resolveId: (id) => (/\/lib\/share$/.test(id) ? here + 'page/share.js' : null) }, react()],
  css: { postcss: { plugins: [tailwind({ ...theme, content: [...used.flatMap((c) => [`${live}src/components/${c}.jsx`, `${now}src/components/${c}.jsx`]), here + 'page/*.jsx'] }), prefix(),
    // The one difference from Pace: someone whose phone reduces motion can choose to see it here.
    { postcssPlugin: 'choose', AtRule: { media: (rule) => { if (!/prefers-reduced-motion:\s*reduce/.test(rule.params)) return; rule.walkRules((r) => { if (r.selectors.includes('*')) { r.selectors = r.selectors.map((s) => `:root:not([data-motion="anyway"]) ${s}`); still++ } }) } } }] } },
  build: { outDir: here + 'dist', emptyOutDir: true, assetsInlineLimit: 1e8, cssCodeSplit: false, modulePreload: false },
})
if (!still) throw new Error('the reduced-motion rule is not where it was')
const files = readdirSync(here + 'dist/assets'), read = (end) => readFileSync(`${here}dist/assets/${files.find((f) => f.endsWith(end))}`, 'utf8')
if (files.length !== 2) throw new Error('more than a script and a stylesheet: ' + files)
const js = read('.js').replace(/<\/(script)/gi, '<\\/$1'), css = read('.css')
const about = 'A preview of proposed changes to the ALX Pace learning app, to try on a phone: a catch-up card in ALX blue and lime that holds two daily games, and three animations with confetti, for a ticked lesson, a finished week and a finished module, whose ribboned medal drops in. A switch compares them with the app as it is today. Navy, lime and blue, in light and dark.'
const page = `<title>Pace animations preview</title>
<meta name="claude:search" content="${about}">
<meta name="claude:viewport-fit-sides" content="cover">
<script>{const r=document.documentElement,q=matchMedia('(prefers-color-scheme: dark)'),f=()=>{const t=r.dataset.theme,d=t?t==='dark':q.matches;r.classList.toggle('dark',d);r.style.colorScheme=d?'dark':'light'};f();q.addEventListener('change',f);new MutationObserver(f).observe(r,{attributes:true,attributeFilter:['data-theme']})}</script>
<style>${css}</style>
<div id="root"></div>
<script type="module">${js}</script>
`
writeFileSync(here + 'pace-animations.html', page)
writeFileSync(here + 'wrapped.html', `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><style>:root{color-scheme:light;padding:env(safe-area-inset-top,0) 0 env(safe-area-inset-bottom,0)}body{margin:0;font-size:14px}img{max-width:100%}[hidden]{display:none!important}</style></head><body>${page}</body></html>`)
console.log(`one page, ${Math.round(page.length / 1024)} KB; addresses in it: ${[...new Set(page.match(/https?:\/\/[^"'\s)`\\]+/g))].join(' ')}`)
