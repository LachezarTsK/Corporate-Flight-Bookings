
class Solution {

    fun corpFlightBookings(bookings: Array<IntArray>, totalFlights: Int): IntArray {
        val reservedSeatsPerFlight = IntArray(totalFlights)

        for ((start, end, seats) in bookings) {
            reservedSeatsPerFlight[start - 1] += seats
            if (end < totalFlights) {
                reservedSeatsPerFlight[end] -= seats
            }
        }

        for (i in 1..<totalFlights) {
            reservedSeatsPerFlight[i] += reservedSeatsPerFlight[i - 1]
        }

        return reservedSeatsPerFlight
    }
}
