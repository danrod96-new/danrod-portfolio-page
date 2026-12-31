import test from 'node:test'
import assert from 'node:assert/strict'
import { langFromPath, localizeLinks, pathFor, stripLang } from '../src/paths.js'

test('detects Spanish only on the /es route prefix', () => {
  assert.equal(langFromPath('/es'), 'es')
  assert.equal(langFromPath('/es/'), 'es')
  assert.equal(langFromPath('/es/blog/post/'), 'es')
  assert.equal(langFromPath('/espanol/'), 'en')
  assert.equal(langFromPath('/blog/es/'), 'en')
  assert.equal(langFromPath('/'), 'en')
})

test('strips the language prefix without changing other paths', () => {
  assert.equal(stripLang('/es'), '/')
  assert.equal(stripLang('/es/'), '/')
  assert.equal(stripLang('/es/blog/post/'), '/blog/post/')
  assert.equal(stripLang('/espanol/'), '/espanol/')
  assert.equal(stripLang('/blog/post/'), '/blog/post/')
})

test('adds the Spanish prefix to page paths', () => {
  assert.equal(pathFor('es', '/'), '/es/')
  assert.equal(pathFor('es', '/#contact'), '/es/#contact')
  assert.equal(pathFor('es', '/blog/post/'), '/es/blog/post/')
  assert.equal(pathFor('en', '/blog/post/'), '/blog/post/')
})

test('localizes internal page links but leaves assets and external links alone', () => {
  const html = [
    '<a href="/">home</a>',
    '<a href="/#contact">contact</a>',
    '<a href="/blog/">blog</a>',
    '<a href="/blog/post/">post</a>',
    '<a href="/contributions/">contributions</a>',
    '<a href="/client-sites/">clients</a>',
    '<a href="/privacy/">privacy</a>',
    '<img src="/images/photo.webp">',
    '<a href="https://example.com/">external</a>',
  ].join(' ')

  assert.equal(
    localizeLinks(html, 'es'),
    [
      '<a href="/es/">home</a>',
      '<a href="/es/#contact">contact</a>',
      '<a href="/es/blog/">blog</a>',
      '<a href="/es/blog/post/">post</a>',
      '<a href="/es/contributions/">contributions</a>',
      '<a href="/es/client-sites/">clients</a>',
      '<a href="/es/privacy/">privacy</a>',
      '<img src="/images/photo.webp">',
      '<a href="https://example.com/">external</a>',
    ].join(' '),
  )
  assert.equal(localizeLinks(html, 'en'), html)
})
