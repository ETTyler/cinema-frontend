import MovieCard from "@/app/components/movieCard";
import { Button, Center, Flex, Grid, GridCol, Text} from "@mantine/core";
import { notFound } from "next/navigation";
import SeatMap from "./seatMap";

export default async function ShowtimePage({ params }: { params: { showtimeID: string } }) {
    const { showtimeID } = await params;
    if (!showtimeID) {
        notFound();
    }
    
    const res = await fetch(`${process.env.NEXT_PUBLIC_API}screens/showtime/${showtimeID}`, {
        method: 'GET'
    });

    if (!res.ok) {
        notFound()
    }

    const showtimeData = await res.json()

    if (!showtimeData) {
        notFound()
    }

    return (
        <>
        <Grid justify="space-between" align="flex-start" gutter="md" pt="3%">
        <GridCol span={3}>
            <Center>
            <MovieCard
                title={showtimeData.movie.title}
                poster={showtimeData.movie.poster}
                releaseDate={showtimeData.movie.releaseDate}
                durationMinutes={showtimeData.movie.durationMinutes}
                trailer={showtimeData.movie.trailer}
                movieId={showtimeData.movie.movieId}
                homepage={false}
            />
            </Center>
        </GridCol>
        <GridCol span={7}>
            <SeatMap showtime={showtimeData} />
        </GridCol>
        <GridCol span={2}>
        </GridCol>
        </Grid>
        </>
    );
}