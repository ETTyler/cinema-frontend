'use client';
import { useEffect, useState } from 'react';
import { Card, Center, Divider, Grid, GridCol, Paper, Text, Title, Button } from '@mantine/core';
import Link from 'next/link';

export default function ConfirmationPage() {
  const [bookingDetails, setBookingDetails] = useState<any>(JSON.parse(localStorage.getItem('bookingDetails') || '{}'));

  useEffect(() => {
    const details = localStorage.getItem('bookingDetails');
    if (details) setBookingDetails(JSON.parse(details));
  }, []);

  console.log('Booking Details:', bookingDetails);
  return (
    <>
      <Center>
        <Text size='xl' fw={700} mt={50}>
          Booking Confirmed!
        </Text>
      </Center>
      <Grid justify="center" align="flex-start" gutter="lg" p="3%">
        <GridCol span="content">
          <Paper shadow="md" p="xl" bg="var(--mantine-color-dark-8)" radius="md" withBorder w={600}>
            <Text size="lg" fw={700} mb="md" ta="center">
              Thank you for your purchase {bookingDetails.user.firstName || 'Valued Customer'}!
            </Text>
            <Text ta="center" mb="sm" c="dimmed">
              Your booking has been successfully processed.
            </Text>
            {bookingDetails && (
              <>
                <Divider my="md" />
                <Text ta="center" fw={700} mb="md">Booking ID: {bookingDetails.bookingId}</Text>
                {/* Add more details as needed */}
              </>
            )}
            <Text ta="center" c="dimmed" mb="md">
              You will receive a confirmation email to {bookingDetails.user.email} shortly with your ticket details.
            </Text>
            <Divider my="md" />
            <Center>
              <Button
                component={Link}
                href="/"
                color="blue"
                size="md"
                variant="filled"
              >
                Back to Home
              </Button>
            </Center>
          </Paper>
        </GridCol>
      </Grid>
    </>
  );
}