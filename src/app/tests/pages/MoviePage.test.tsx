import { render, screen, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'
import { MantineProvider } from '@mantine/core'
import MoviePage from '@/app/movie/[movieID]/page'

// Mock the fetch response
const mockMovieData = {
  movieId: '1',
  title: 'Test Movie',
  director: 'Test Director',
  description: 'Test description',
  poster: 'https://example.com/poster.jpg',
  releaseDate: '2024-01-01',
  durationMinutes: '120',
  trailer: 'https://youtube.com/watch?v=test',
  genre: { genreName: 'Action' },
  ageRating: { ratingCode: 'PG-13' }
}

const mockParams = { movieID: '1' }

// Mock the fetch function
beforeEach(() => {
  (global.fetch as jest.Mock).mockResolvedValueOnce({
    ok: true,
    json: async () => mockMovieData,
  })
})

afterEach(() => {
  jest.clearAllMocks()
})

describe('MoviePage', () => {
  it('renders movie information correctly', async () => {
    render(
      <MantineProvider>
        <MoviePage params={mockParams} />
      </MantineProvider>
    )

    await waitFor(() => {
      expect(screen.getByText('Test Movie')).toBeInTheDocument()
    })

    expect(screen.getByText('Test Director')).toBeInTheDocument()
    expect(screen.getByText('Test description')).toBeInTheDocument()
    expect(screen.getByText('Action')).toBeInTheDocument()
    expect(screen.getByText('PG-13')).toBeInTheDocument()
  })

  it('fetches movie data with correct URL', async () => {
    render(
      <MantineProvider>
        <MoviePage params={mockParams} />
      </MantineProvider>
    )

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        'http://localhost:8080/api/v1/movies/1',
        { method: 'GET' }
      )
    })
  })

  it('renders trailer iframe when trailer is available', async () => {
    render(
      <MantineProvider>
        <MoviePage params={mockParams} />
      </MantineProvider>
    )

    await waitFor(() => {
      const iframe = screen.getByTitle('Trailer')
      expect(iframe).toBeInTheDocument()
      expect(iframe).toHaveAttribute('src', 'https://www.youtube.com/embed/test')
    })
  })
})

function beforeEach(arg0: () => void) {
    throw new Error('Function not implemented.')
}
