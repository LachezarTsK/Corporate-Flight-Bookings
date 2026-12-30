
package main

func corpFlightBookings(bookings [][]int, totalFlights int) []int {
    reservedSeatsPerFlight := make([]int, totalFlights)

    for _, booking := range bookings {
        start := booking[0]
        end := booking[1]
        seats := booking[2]

        reservedSeatsPerFlight[start-1] += seats
        if end < totalFlights {
            reservedSeatsPerFlight[end] -= seats
        }
    }

    for i := 1; i < totalFlights; i++ {
        reservedSeatsPerFlight[i] += reservedSeatsPerFlight[i - 1]
    }

    return reservedSeatsPerFlight
}
