
using System;

public class Solution
{
    public int[] CorpFlightBookings(int[][] bookings, int totalFlights)
    {
        int[] reservedSeatsPerFlight = new int[totalFlights];

        foreach (int[] booking in bookings)
        {
            int start = booking[0];
            int end = booking[1];
            int seats = booking[2];

            reservedSeatsPerFlight[start - 1] += seats;
            if (end < totalFlights)
            {
                reservedSeatsPerFlight[end] -= seats;
            }
        }

        for (int i = 1; i < totalFlights; ++i)
        {
            reservedSeatsPerFlight[i] += reservedSeatsPerFlight[i - 1];
        }

        return reservedSeatsPerFlight;
    }
}
