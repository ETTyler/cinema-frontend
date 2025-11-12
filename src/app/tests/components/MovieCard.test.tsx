import { render, screen } from '@testing-library/react'
import { MantineProvider } from '@mantine/core'
import MovieCard from '@/app/components/movieCard'

const mockMovie = {
  title: 'Test Movie',
  poster: 'https://example.com/poster.jpg',
  releaseDate: '2024-01-01',
  durationMinutes: '120',
  trailer: 'https://youtube.com/watch?v=test',
  movieId: '1',
  homepage: true
}

const renderWithMantine = (component: React.ReactElement) => {
  return render(
    <MantineProvider>
      {component}
    </MantineProvider>
  )
}

describe('MovieCard', () => {
  it('renders movie information correctly', () => {
    renderWithMantine(<MovieCard {...mockMovie} />)
    
    expect(screen.getByText('Test Movie')).toBeInTheDocument()
    expect(screen.getByText('2024-01-01 • 120 min')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Movie Poster' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Watch Trailer' })).toBeInTheDocument()
  })

  it('has correct link to movie page', () => {
    renderWithMantine(<MovieCard {...mockMovie} />)
    
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', '/movie/1')
  })

  it('has correct trailer link', () => {
    renderWithMantine(<MovieCard {...mockMovie} />)
    
    const trailerButton = screen.getByRole('button', { name: 'Watch Trailer' })
    const trailerLink = trailerButton.closest('a')
    expect(trailerLink).toHaveAttribute('href', 'https://youtube.com/watch?v=test')
    expect(trailerLink).toHaveAttribute('target', '_blank')
  })
})