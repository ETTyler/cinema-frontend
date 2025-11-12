import { Container, Card, CardSection, Title, Image, Badge, Text, Button, Group, Stack, Grid, ThemeIcon, Box, Paper, rgba, Center } from "@mantine/core";
import Link from "next/link";

export default function MovieCard({
    title,
    poster,
    releaseDate,
    durationMinutes,
    trailer,
    movieId,
    homepage
}: {
    title: string;
    poster: string;
    releaseDate: string;
    durationMinutes: string;
    trailer: string;
    movieId: string;
    homepage: boolean;
}) {
    return (
      <Card radius="xs" w={150} h={350} bg="var(--mantine-color-body)">
        <Stack h="100%" justify="space-between" gap={0}>
          <Box>
            <Link href={`/movie/${movieId}`}>
              <CardSection>
                <Image
                  src={poster}
                  h={230}
                  w={150}
                  fit='cover'
                  alt="Movie Poster"
                />
              </CardSection>
              <CardSection mt="xs" mb={0} withBorder>
                <Text size="sm" fw={600}>{title}</Text>
                <Text size="xs" c="dimmed" mt={5} mb={10}>
                  {releaseDate} &bull; {durationMinutes} min
                </Text>
              </CardSection>
            </Link>
          </Box>
          {homepage && (
            <CardSection>
              <a href={trailer} target="_blank" rel="noopener noreferrer">
                <Button variant="light" color="blue" fullWidth>
                  Watch Trailer
                </Button>
              </a>
            </CardSection>
          )}
        </Stack>
      </Card>
    )
}