import MovieCard from "@/app/components/movieCard";
import { notFound } from "next/navigation";
import { Button, Center, Flex, Grid, GridCol, Text, AspectRatio} from "@mantine/core";
import Showtimes from "./showtimes";


export default async function MoviePage({ params }: { params: { movieID: string } }) {
    const { movieID } = await params;
    
    const res = await fetch(`http://localhost:8080/api/v1/movies/${movieID}`, {
        method: 'GET'
    });
    if (!res.ok) {
        notFound();
    }

    const movieData = await res.json()

    if (!movieData) {
        notFound();
    }

    const getEmbedUrl = (url: string) => {
        const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/);
        if (match) {
            return `https://www.youtube.com/embed/${match[1]}`;
        }
        return url; // fallback for already-embed
    }

    return (
      <div style={{ overflow: "hidden" }}>
        <Grid pt="3%">
          <GridCol span={3}>
          </GridCol>
          <GridCol span={6}>
            <h1>{movieData.title}</h1>
          </GridCol>
          <GridCol span={3}>
          </GridCol>
        </Grid>
        <Grid justify="space-between" align="flex-start" gutter="md">
        <GridCol span={3}>
            <Center>
            <MovieCard
                title={movieData.title}
                poster={movieData.poster}
                releaseDate={movieData.releaseDate}
                durationMinutes={movieData.durationMinutes}
                trailer={movieData.trailer}
                movieId={movieData.movieId}
                homepage={false}
            />
            </Center>
        </GridCol>
        <GridCol span={6} >
              {movieData.trailer && (
                <AspectRatio ratio={16 / 9} w="100%" mb="sm">
                  <iframe
                    src={getEmbedUrl(movieData.trailer)}
                    title="Trailer"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{
                      borderRadius: 8,
                      overflow: "hidden",
                    }}
                  />
                </AspectRatio>
              )}
            <Flex direction="column" gap="md" pb={30}>
                <Flex direction="column" gap={0}>
                    <Text size="sm" c="dimmed">Director</Text>
                    <Text>{movieData.director}</Text>
                </Flex>
                <Flex direction="column" gap={0}>
                    <Text size="sm" c="dimmed">Synopsis</Text>
                    <Text>{movieData.description}</Text>
                </Flex>
                <Flex direction="column" gap="xs">
                    <Showtimes movieID={movieData.movieId} />
                </Flex>
            </Flex>
        </GridCol>
        <GridCol span={3}>
            <Center>
            <Flex direction="column" gap="md">
                <Flex direction="column" gap={0}>
                    <Text size="sm" c="dimmed">Genre</Text>
                    <Text>{movieData.genre.genreName}</Text>
                </Flex>
                <Flex direction="column" gap={0}>
                    <Text size="sm" c="dimmed">Age-Rating</Text>
                    <Text>{movieData.ageRating.ratingCode}</Text>
                </Flex>
            </Flex>
            </Center>
        </GridCol>
        </Grid>
      </div>
    );
}