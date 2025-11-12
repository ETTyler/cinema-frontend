import { Badge, Button, Flex, Text } from "@mantine/core";
import Link from "next/link";


export default async function Showtimes({movieID}: { movieID: string }) {

    const res = await fetch(`${process.env.NEXT_PUBLIC_API}movies/${movieID}/showtimes/upcoming`, {
        method: 'GET'
    })
    if (!res.ok) {
        throw new Error('Network response was not ok');
    }

    const showtimeData = await res.json()

    const groupedShowtimes: Record<string, any[]> = {}

    showtimeData.forEach(((showtime: any) => {
        const date = new Date(showtime.startTime).toLocaleDateString()
        if (!groupedShowtimes[date]) groupedShowtimes[date] = [];
        groupedShowtimes[date].push(showtime)
    }))
    
    return (
        <>
            {Object.entries(groupedShowtimes).map(([date, showtimes]) => (
                <div key={date}>
                <Text size="sm" c="dimmed">{date}</Text>
                <Flex direction="row" gap="md" pt={5} wrap="wrap">
                    {showtimes.map((showtime: any) => (
                        <Flex direction="column"  align="center" key={showtime.showtimeId}>
                        <Link href={`/movie/showtime/${showtime.showtimeId}`} passHref key={showtime.showtimeId}>
                        <Button mb={5}>
                            {new Date(showtime.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </Button>
                        </Link>
                         <Badge color="blue" size="md" variant="light">
                            {showtime.format.formatName}
                        </Badge>
                        </Flex>
                    ))}
                </Flex>
                </div>
            ))}
        </>
    )
}