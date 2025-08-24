import { SeatClass, SortOption } from '../types/enums';

// Data passed as props to the root component
export const mockRootProps = {
  currentPage: 'home',
  selectedAirline: null
};

// Mock data for reviews
export const mockReviewsData = {
  reviews: [
    {
      id: "1",
      airlineName: "Emirates",
      airlineCode: "EK",
      flightNumber: "EK215",
      route: {
        departure: "DXB",
        arrival: "JFK"
      },
      flightDate: "2024-01-15T00:00:00Z",
      seatClass: SeatClass.BUSINESS,
      aircraftType: "Boeing 777-300ER",
      ratings: {
        overall: 4.5,
        service: 5.0,
        food: 4.0,
        entertainment: 4.5,
        comfort: 5.0,
        value: 4.0
      },
      title: "Excellent business class experience",
      content: "The service was outstanding and the seat was very comfortable. Food quality was good and entertainment system worked perfectly.",
      reviewerName: "John D.",
      reviewDate: "2024-01-20T00:00:00Z",
      wouldRecommend: true
    },
    {
      id: "2", 
      airlineName: "Lufthansa",
      airlineCode: "LH",
      flightNumber: "LH441",
      route: {
        departure: "FRA",
        arrival: "LAX"
      },
      flightDate: "2024-01-10T00:00:00Z",
      seatClass: SeatClass.ECONOMY,
      aircraftType: "Airbus A350-900",
      ratings: {
        overall: 3.5,
        service: 3.0,
        food: 3.5,
        entertainment: 4.0,
        comfort: 3.0,
        value: 4.0
      },
      title: "Decent economy flight",
      content: "Standard economy experience. Crew was professional but not particularly warm. Food was average for economy class.",
      reviewerName: "Sarah M.",
      reviewDate: "2024-01-12T00:00:00Z",
      wouldRecommend: true
    },
    {
      id: "3",
      airlineName: "Singapore Airlines", 
      airlineCode: "SQ",
      flightNumber: "SQ25",
      route: {
        departure: "SIN",
        arrival: "JFK"
      },
      flightDate: "2024-01-08T00:00:00Z",
      seatClass: SeatClass.FIRST,
      aircraftType: "Airbus A350-900ULR",
      ratings: {
        overall: 5.0,
        service: 5.0,
        food: 5.0,
        entertainment: 5.0,
        comfort: 5.0,
        value: 4.5
      },
      title: "World-class first class service",
      content: "Absolutely incredible experience from start to finish. The suite was spacious, food was restaurant quality, and service was impeccable.",
      reviewerName: "Michael R.",
      reviewDate: "2024-01-10T00:00:00Z",
      wouldRecommend: true
    }
  ],
  airlines: [
    {
      code: "EK",
      name: "Emirates",
      averageRating: 4.2,
      totalReviews: 1247
    },
    {
      code: "LH", 
      name: "Lufthansa",
      averageRating: 3.8,
      totalReviews: 892
    },
    {
      code: "SQ",
      name: "Singapore Airlines", 
      averageRating: 4.6,
      totalReviews: 1056
    },
    {
      code: "BA",
      name: "British Airways",
      averageRating: 3.9,
      totalReviews: 1134
    },
    {
      code: "QF",
      name: "Qantas",
      averageRating: 4.1,
      totalReviews: 743
    }
  ]
};