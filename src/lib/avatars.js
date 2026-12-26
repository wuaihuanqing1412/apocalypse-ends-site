const modules = import.meta.glob('../assets/avatar/*.png', {
  eager: true,
  query: '?url',
  import: 'default',
})

const map = {}
for (const [filePath, url] of Object.entries(modules)) {
  const id = filePath.split('/').pop().replace('.png', '')
  map[id] = url
}

export function avatarUrl(id) {
  return map[id] || ''
}

export const AVATAR_COUNT = Object.keys(map).length
