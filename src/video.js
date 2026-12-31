// Click handler for a post's text: a click on a video preview (the ```youtube block in scripts/markdown.js) replaces it
// with YouTube's player. Until then the page requests nothing from YouTube.
export function playVideo(event, lang) {
  const link = event.target.closest('a[data-youtube]')
  // Ctrl, Cmd or Shift+click keep their usual meaning: open the link in a new tab or window.
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  event.preventDefault()

  const player = document.createElement('iframe')
  player.className = 'video__player'
  player.title = link.dataset.title
  player.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture'
  // YouTube refuses to play embeds that don't say which site they're on.
  player.referrerPolicy = 'strict-origin-when-cross-origin'
  player.src = `https://www.youtube-nocookie.com/embed/${link.dataset.youtube}?autoplay=1&rel=0&hl=${lang}`
  link.replaceWith(player)
  player.focus()
}
