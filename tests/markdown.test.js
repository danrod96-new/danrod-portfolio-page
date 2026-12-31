import test from 'node:test'
import assert from 'node:assert/strict'
import { readingMinutes, renderMarkdown } from '../scripts/markdown.js'

test('renders Markdown from either a string or a line array', () => {
  assert.match(renderMarkdown('## Hello'), /<h2>Hello<\/h2>/)
  assert.match(renderMarkdown(['## Hello', '', 'A paragraph.']), /<p>A paragraph\.<\/p>/)
  assert.equal(renderMarkdown(null).trim(), '')
})

test('highlights known code languages and safely escapes unknown code blocks', () => {
  const known = renderMarkdown('```js\nconst answer = 42\n```')
  assert.match(known, /language-js/)
  assert.match(known, /hljs-keyword/)

  const unknown = renderMarkdown('```not-a-real-language\n<script>&"\n```')
  assert.match(unknown, /&lt;script&gt;&amp;&quot;/)
  assert.doesNotMatch(unknown, /<script>/)
  assert.doesNotMatch(unknown, /language-not-a-real-language/)
})

test('estimates a minimum of one minute and rounds longer reading times', () => {
  assert.equal(readingMinutes(''), 1)
  assert.equal(readingMinutes('one two three'), 1)
  assert.equal(readingMinutes(Array(300).fill('word')), 2)
  assert.equal(readingMinutes(Array(500).fill('word').join(' ')), 3)
})

const video = ['```youtube', 'id: aqz-KE-bpKQ', 'title: Drupal & "AI": a demo', 'image: /blog/localai.webp', '```']

test('turns a youtube block into a preview that loads nothing from YouTube', () => {
  const html = renderMarkdown(video)
  assert.match(html, /href="https:\/\/www\.youtube\.com\/watch\?v=aqz-KE-bpKQ"/)
  assert.match(html, /data-title="Drupal &amp; &quot;AI&quot;: a demo"/)
  assert.match(html, /Play video: Drupal/)
  assert.match(renderMarkdown(video, 'es'), /Reproducir video: Drupal/)
  assert.doesNotMatch(html, /<iframe|<script|src="(?!\/blog\/)/)
})

test('rejects youtube blocks with a bad ID, no title or an image from another site', () => {
  const without = (key, line) => video.map((l) => (l.startsWith(key) ? line : l))
  assert.throws(() => renderMarkdown(without('id', 'id: https://youtu.be/aqz-KE-bpKQ')), /11-character ID/)
  assert.throws(() => renderMarkdown(without('title', '')), /"title" is missing/)
  assert.throws(() => renderMarkdown(without('image', 'image: https://i.ytimg.com/vi/x/hq.jpg')), /file on this site/)
  assert.throws(() => renderMarkdown(without('image', 'image: //i.ytimg.com/vi/x/hq.jpg')), /file on this site/)
})
