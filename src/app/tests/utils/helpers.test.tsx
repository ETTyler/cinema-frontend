describe('getEmbedUrl utility function', () => {
  const getEmbedUrl = (url: string) => {
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/);
    if (match) {
      return `https://www.youtube.com/embed/${match[1]}`;
    }
    return url;
  }

  it('converts YouTube watch URL to embed URL', () => {
    const watchUrl = 'https://youtube.com/watch?v=dQw4w9WgXcQ'
    const embedUrl = getEmbedUrl(watchUrl)
    expect(embedUrl).toBe('https://www.youtube.com/embed/dQw4w9WgXcQ')
  })

  it('converts YouTube short URL to embed URL', () => {
    const shortUrl = 'https://youtu.be/dQw4w9WgXcQ'
    const embedUrl = getEmbedUrl(shortUrl)
    expect(embedUrl).toBe('https://www.youtube.com/embed/dQw4w9WgXcQ')
  })

  it('returns original URL if not a YouTube URL', () => {
    const otherUrl = 'https://vimeo.com/12345'
    const result = getEmbedUrl(otherUrl)
    expect(result).toBe(otherUrl)
  })
})