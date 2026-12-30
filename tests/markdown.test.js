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
