
#include <vector>
using namespace std;

class Solution {

public:
    vector<int> corpFlightBookings(vector<vector<int>>& bookings, int totalFlights) {
        vector<int> reservedSeatsPerFlight(totalFlights);

        for (const auto& booking : bookings) {
            int start = booking[0];
            int end = booking[1];
            int seats = booking[2];

            reservedSeatsPerFlight[start - 1] += seats;
            if (end < totalFlights) {
                reservedSeatsPerFlight[end] -= seats;
            }
        }

        for (int i = 1; i < totalFlights; ++i) {
            reservedSeatsPerFlight[i] += reservedSeatsPerFlight[i - 1];
        }

        return reservedSeatsPerFlight;
    }
};
