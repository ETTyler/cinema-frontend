'use client'
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button, Flex, Box, Text, Group, Title, Badge } from "@mantine/core";

type Seat = {
  seatId: number;
  rowLabel: string;
  seatNumber: number;
  isAccessible: boolean;
  isPriority: boolean;
};

export default function SeatMap({showtime}: { showtime: any }) {
  const [selected, setSelected] = useState<number[]>([]);
  const [seats, setSeats] = useState<Seat[]>([])
  const [reservedSeats, setReservedSeats] = useState<number[]>([]);

    useEffect(() => {
    async function fetchSeats() {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API}screens/${showtime.screen.screenId}/seats`); 
      if (res.ok) {
        const data = await res.json();
        setSeats(data);
      }
    }
    fetchSeats();
    async function fetchReservedSeats() {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API}screens/showtime/${showtime.showtimeId}/seats`);
      if (res.ok) {
        const data = await res.json();
        setReservedSeats(data.filter((item: any) => item.isBooked).map((item: any) => item.seat.seatId))
      }
    }
    fetchReservedSeats();
  }, [showtime.showtimeId]);


  const handleSelect = (seatId: number) => {
    setSelected((prev) =>
      prev.includes(seatId)
        ? prev.filter((id) => id !== seatId)
        : [...prev, seatId]
    );
  };

  const rows = Array.from(new Set(seats.map(seat => seat.rowLabel))).sort();

  return (
    <Box>
      <Flex direction="row" align="center" >
        <h2>
          Screen {showtime.screen.number}
        </h2>
        <Badge color="blue" size="md" variant="light" ml={5}>
          {showtime.format.formatName}
         </Badge>
      </Flex>

      <Text mb="md" c="dimmed" size="sm">
        {new Date(showtime.startTime).toLocaleString("en-GB", {
          dateStyle: "medium"
        })} at {new Date(showtime.startTime).toLocaleTimeString("en-GB", {
          timeStyle: "short"
        })}
      </Text>
        <Flex justify="center" mt="lg" gap="md">
          <Button variant="filled" color="blue">
            Selected
          </Button>
          <Button disabled>Reserved</Button>
          <Button variant="default" color="dark">
            Available
          </Button>
          <Button variant="filled" color="yellow">
            Priority
          </Button>
          <Button variant="filled" color="green">
            Accessible
          </Button>
        </Flex>
      <Box mx="auto" my="xl" h={40} w="70%" bg="gray.6" style={{ borderRadius: 4 }}>
        <Flex justify="center" align="center" h="100%">
          <Text size="sm" c="white" fw={700}>
            Screen
          </Text>
        </Flex>

      </Box>
        <Flex direction="column" gap="xs" align="center">
          {rows.map(rowLabel => (
            <Group key={rowLabel}>
              {seats
                .filter(seat => seat.rowLabel === rowLabel)
                .sort((a, b) => a.seatNumber - b.seatNumber)
                .map(seat => {
                  const seatLabel = `${seat.rowLabel}${seat.seatNumber}`;
                  const isSelected = selected.includes(seat.seatId);
                  const isReserved = reservedSeats.includes(seat.seatId);

                  let color = "dark";
                  let variant: "filled" | "default" | "light" = "default";
                  let disabled = false;

                  if (isReserved) {
                    color = "gray"
                    disabled = true;
                  } else if (isSelected) {
                    color = "blue";
                    variant = "filled";
                  } else if (seat.isPriority) {
                    color = "yellow";
                    variant = "filled";
                  } else if (seat.isAccessible) {
                    color = "green";
                    variant = "filled";
                  }

                  return (
                    <Button
                      key={seat.seatId}
                      size="xs"
                      variant={variant}
                      color={color}
                      disabled={disabled}
                      onClick={() => handleSelect(seat.seatId)}
                      style={{
                        width: 32,
                        height: 32,
                        padding: 0,
                      }}
                    >
                      {seat.rowLabel}{seat.seatNumber}
                    </Button>
                  );
                })}
            </Group>
          ))}
        </Flex>
        <Box mt="xl" ta="center">
          {selected.length > 0 ? (
            <>
              <Text mb="xs" fw={500}>
                Selected seats: {seats.filter(seat => selected.includes(seat.seatId)).map(seat => `${seat.rowLabel}${seat.seatNumber}`).join(", ")}
              </Text>
              <Button
                color="blue"
                size="md"
                mt="xs"
                component={Link}
                href={`/checkout?showtimeId=${showtime.showtimeId}&seats=${selected.join(",")}`}
              >
                Go to Checkout
              </Button>
            </>
          ) : (
            <Text c="dimmed" size="sm">
              No seats selected.
            </Text>
          )}
        </Box>
      </Box>
  )
}

