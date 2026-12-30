
/**
 * @param {number[][]} bookings
 * @param {number} totalFlights
 * @return {number[]}
 */
var corpFlightBookings = function (bookings, totalFlights) {
    const reservedSeatsPerFlight = new Array(totalFlights).fill(0);
    
    /*
     Alternatively: for (let [start, end, seats] of bookings){...}
     This alternative is 2 to 3 times slower than the implementation below,
     as measured by leetcode runtime for all test cases.
     */
    for (let booking of bookings) {
        const start = booking[0];
        const end = booking[1];
        const seats = booking[2];

        reservedSeatsPerFlight[start - 1] += seats;
        if (end < totalFlights) {
            reservedSeatsPerFlight[end] -= seats;
        }
    }

    for (let i = 1; i < totalFlights; ++i) {
        reservedSeatsPerFlight[i] += reservedSeatsPerFlight[i - 1];
    }

    return reservedSeatsPerFlight;
};
