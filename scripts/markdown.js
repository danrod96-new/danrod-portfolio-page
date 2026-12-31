// Markdown → HTML for blog posts, with code blocks highlighted by highlight.js. It only runs in Node: the blog plugin
// in vite.config.js uses it while building (and in the dev server), and scripts/prerender.js for the generated pages,
// so visitors get ready-made HTML and the highlighter never ships to the browser. The colours are in src/index.css.
import hljs from 'highlight.js'
import { Marked } from 'marked'
import { strings } from '../src/strings.js'

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// A ```youtube block (see the README): a preview image linking to the video. Nothing is requested from YouTube until a
// visitor clicks it, when src/video.js swaps in the player; without JavaScript the link opens the video on YouTube.
// A mistake in the block stops the build rather than publishing a broken video.
function youtube(source, lang) {
  const { id, title, image } = Object.fromEntries(
    source.split('\n').filter((line) => line.trim()).map((line) => {
      const [, key, value] = line.match(/^\s*(\w+):\s*(.*?)\s*$/) ?? []
      return [key, value]
    }),
  )
  if (!/^[\w-]{11}$/.test(id ?? '')) throw new Error(`youtube block: "id" must be the video's 11-character ID, got "${id ?? ''}"`)
  if (!title) throw new Error(`youtube block ${id}: "title" is missing`)
  if (!/^\/(?!\/)/.test(image ?? '')) throw new Error(`youtube block ${id}: "image" must be a file on this site, like /blog/picture.webp`)
  const t = strings[lang].video
  return (
    `<figure class="video"><a class="video__play" href="https://www.youtube.com/watch?v=${id}" data-youtube="${id}" data-title="${escape(title)}">` +
    `<img src="${escape(image)}" alt="" loading="lazy" /><span class="video__icon" aria-hidden="true"></span>` +
    `<span class="video__title">${escape(t.play(title))}</span></a><figcaption>${escape(t.note)}</figcaption></figure>\n`
  )
}

// One parser per language, since video blocks contain interface text.
const parser = (pageLang) => new Marked({
  renderer: {
    // ```scilab, ```bash, ```php…: any language highlight.js knows. Without one, or with an unknown one, the code is
    // shown plain rather than guessed at.
    code({ text, lang }) {
      const language = lang?.trim().split(/\s/)[0]
      if (language === 'youtube') return youtube(text, pageLang)
      const known = language && hljs.getLanguage(language)
      const html = known ? hljs.highlight(text, { language, ignoreIllegals: true }).value : escape(text)
      return `<pre><code class="hljs${known ? ` language-${escape(language)}` : ''}">${html}\n</code></pre>\n`
    },
  },
})
const parsers = { en: parser('en'), es: parser('es') }

const text = (body) => (Array.isArray(body) ? body.join('\n') : body ?? '')

export const renderMarkdown = (body, lang = 'en') => parsers[lang].parse(text(body))

export const readingMinutes = (body) => Math.max(1, Math.round(text(body).split(/\s+/).length / 200))
