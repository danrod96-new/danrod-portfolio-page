import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { privacy } from '../src/content/privacy.js'

const blogDir = new URL('../src/content/blog/', import.meta.url)
const files = readdirSync(blogDir).filter((file) => file.endsWith('.json'))
const posts = files.map((file) => ({ file, post: JSON.parse(readFileSync(new URL(file, blogDir), 'utf8')) }))
const languages = ['en', 'es']

test('blog posts have unique URL-safe slugs and valid ISO dates', () => {
  const slugs = posts.map(({ post }) => post.slug)
  assert.equal(new Set(slugs).size, slugs.length, 'post slugs must be unique')

  for (const { file, post } of posts) {
    assert.match(post.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `${file}: invalid slug`)
    assert.match(post.date, /^\d{4}-\d{2}-\d{2}$/, `${file}: date must use YYYY-MM-DD`)
    assert.equal(new Date(`${post.date}T12:00:00Z`).toISOString().slice(0, 10), post.date, `${file}: invalid calendar date`)
  }
})

test('published blog posts provide titles, summaries and bodies in both languages', () => {
  for (const { file, post } of posts.filter(({ post }) => !post.draft)) {
    for (const field of ['title', 'summary', 'body']) {
      assert.ok(post[field] && typeof post[field] === 'object', `${file}: ${field} must be localized`)
      for (const language of languages) {
        assert.ok(post[field][language], `${file}: missing ${language} ${field}`)
      }
    }

    assert.ok(Array.isArray(post.body.en), `${file}: English body must be a Markdown line array`)
    assert.ok(Array.isArray(post.body.es), `${file}: Spanish body must be a Markdown line array`)
    assert.ok(Array.isArray(post.tags), `${file}: tags must be an array`)
  }
})

test('the privacy policy mentions YouTube once a published post has a video', () => {
  const withVideo = posts.filter(({ post }) => !post.draft && /```youtube/.test(JSON.stringify(post.body)))
  if (!withVideo.length) return
  for (const language of languages) {
    assert.match([privacy.body[language]].flat().join('\n'), /YouTube/, `${withVideo[0].file} has a video: add YouTube to the ${language} privacy policy`)
  }
})
