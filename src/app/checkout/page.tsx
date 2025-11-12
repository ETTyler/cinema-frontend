'use client'
import { Button, Card, Center, Divider, Grid, GridCol, Group, List, Paper, Title, Text, Select } from '@mantine/core';
import { useSearchParams } from 'next/navigation';
import MovieCard from '../components/movieCard';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const searchParams = useSearchParams();
  const showtimeId = searchParams.get('showtimeId');
  const seats = searchParams.get('seats'); // This will be a comma-separated string, e.g. "101,102,103"
  const router = useRouter();

  // To get an array of seatIds:
  const seatIds = seats ? seats.split(',') : [];

  const [showtimeData, setShowtimeData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [ticketTypes, setTicketTypes] = useState<{ [seatId: string]: string }>({});

  const TICKET_TYPES = [
    { value: 'adult', label: 'Adult' },
    { value: 'child', label: 'Child' },
    { value: 'senior', label: 'Senior' },
  ];

  const TICKET_TYPE_IDS: Record<string, number> = {
    '2D-adult': 1,
    '3D-adult': 2,
    'IMAX-adult': 3,
    'child': 4,    // child is always 4, regardless of format
    'senior': 5,   // senior is always 5, regardless of format
  };

  function getTicketPrice(type: string, format: string) {
    if (type === 'child' || type === 'senior') return 5;   // fixed price
    // adult price depends on format
    if (format === 'IMAX' || format === '3D' ) return 15;
    return 10; // 2D or other
  }


  async function processPayment() {
    if (!showtimeId || seatIds.length === 0) return;
    const format = showtimeData.format.formatName;
    const orderDetails = {
      userId: 1, // Replace with actual user ID
      showtimeId,
      paymentMethod: "Credit Card",
      seats: seatIds.map(id => {
        const type = ticketTypes[id] || 'adult';
        let ticketTypeId;
        if (type === 'adult') {
          ticketTypeId = TICKET_TYPE_IDS[`${format}-adult`];
        } else {
          ticketTypeId = TICKET_TYPE_IDS[type];
        }
        console.log('seatId:', id, 'type:', type, 'format:', format, 'ticketTypeId:', ticketTypeId);
        return {
          seatId: id,
          ticketTypeId: Number(ticketTypeId), 
        };
      }),
      concessionOrders: [],
    };
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BOOKING_API}bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderDetails),
      });

      if (!response.ok) {
        throw new Error('Payment processing failed');
      }

      const result = await response.json();
      // Redirect to confirmation page or show success message
      localStorage.setItem('bookingDetails', JSON.stringify(result))
      router.push('/checkout/confirmation');
      
    } catch (error) {
      console.error('Error processing payment:', error);
      // Show error message to user
    }
  }
  
  useEffect(() => {
    if (!showtimeId) return;
    async function fetchShowtime() {
      setLoading(true);
      try {
          // Fetch showtime info
        const showtimeRes = await fetch(`${process.env.NEXT_PUBLIC_API}screens/showtime/${showtimeId}`);
        if (!showtimeRes.ok) throw new Error('Failed to fetch showtime');
        const showtime = await showtimeRes.json();
        setShowtimeData(showtime);
      } catch (error) {
        console.error('Error fetching showtime:', error);
        setShowtimeData(null);
      } finally {
        setLoading(false);
      }
    }
    fetchShowtime();
  }, [showtimeId]);

    useEffect(() => {
    if (seatIds.length > 0) {
      setTicketTypes((prev) => {
        const updated = { ...prev };
        seatIds.forEach((id) => {
          if (!updated[id]) updated[id] = 'adult';
        });
        // Remove deselected seats
        Object.keys(updated).forEach((id) => {
          if (!seatIds.includes(id)) delete updated[id];
        });
        return updated;
      });
    }
  }, [seats]);



  if (loading) {
    return <Text>Loading...</Text>;
  }

  const total = seatIds.reduce(
    (sum, id) => sum + getTicketPrice(ticketTypes[id] || 'adult', showtimeData.format.formatName),
    0
  );

  return (
    <>
    <Center>
      <Text size='xl' fw={700} mt="xl">Checkout</Text>
    </Center>
      <Grid justify="center" align="flex-start" gutter="xl" p="3%">
        {/* Movie Card */}
          <GridCol span="content">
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

        {/* Main Checkout Info */}
        <GridCol span="content">
          <Paper shadow="md" p="lg" bg="var(--mantine-color-dark-8)" radius="md" withBorder w={600}>
            <Text size='lg' fw={700}>Showtime Details</Text>
            <Group mb="md">
              <Text c="dimmed">Date: <b><span style={{color: 'white'}}>{new Date(showtimeData.startTime).toLocaleDateString('en-GB', { dateStyle: "medium" })}</span></b></Text>
              <Text c="dimmed">Time: <b><span style={{color: 'white'}}>{new Date(showtimeData.startTime).toLocaleTimeString('en-GB', { timeStyle: "short" })}</span></b></Text>
              <Text c="dimmed">Screen: <b><span style={{color: 'white'}}>{showtimeData.screen.number}</span></b></Text>
              <Text c="dimmed">Format: <b><span style={{color: 'white'}}>{showtimeData.format.formatName}</span></b></Text>
            </Group>
            <Divider mb="md" />
            <Text size='lg' fw={700}>Selected Seats</Text>
            <List>
              {seatIds.length > 0 ? (
                seatIds.map((id) => (
                  <List.Item key={id}>
                    <Group gap="xs">
                      <Text>Seat #{id}</Text>
                      <Select
                        data={TICKET_TYPES}
                        value={ticketTypes[id]}
                        onChange={(value) =>
                          setTicketTypes((prev) => ({ ...prev, [id]: value || 'adult' }))
                        }
                        w={120}
                        size="xs"
                      />
                      <Text c="dimmed" size="sm">
                        £{getTicketPrice(ticketTypes[id] || 'adult', showtimeData.format.formatName)}
                      </Text>
                    </Group>
                  </List.Item>
                ))
              ) : (
                <Text c="dimmed" size="sm">No seats selected.</Text>
              )}
            </List>
            <Divider my="md" />
            <Group justify="space-between" align="center">
              <Text fw={700}>Total: £{total.toFixed(2)}</Text>
              <Button variant="filled"  size="md" onClick={() => processPayment()}>
                Confirm & Pay
              </Button>
            </Group>
          </Paper>
        </GridCol>

        {/* (Optional) Order Summary or Offers */}
        <GridCol span="content">
          <Card shadow="sm" p="md" radius="md" withBorder>
            <Text size='lg' fw={700} mb="xs">Order Summary</Text>
            <Text c="dimmed" size="sm" mb="xs">Movie: <b><span style={{color: 'white'}}>{showtimeData.movie.title}</span></b></Text>
            <Text c="dimmed" size="sm" mb="xs">Seats: <b><span style={{color: 'white'}}>{seatIds.join(', ') || "None"}</span></b></Text>
            <Text c="dimmed" size="sm" mb="xs">Showtime: <b><span style={{color: 'white'}}>{new Date(showtimeData.startTime).toLocaleDateString()} {new Date(showtimeData.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span></b></Text>
            <Divider my="sm" />
            <Text size="sm" c="dimmed">Add-ons, discounts, or info here.</Text>
          </Card>
        </GridCol>
      </Grid>
    </>
  );
}