export const SelectTravelesList = [
    {
        id: '1',
        title: 'Myself',
        desc: 'You are traveling alone',
        icon: '🕺🏻',
        people: 1,

    },
    {
        id: '2',
        title: 'A couple',
        desc: 'You are traveling with your partner',
        icon: '💑',
        people: 2,

    },
    {
        id: '3',
        title: 'Family',
        desc: 'You are traveling with your family',
        icon: '👪',
        people: 4,

    },
    {
        id: '4',
        title: 'Friends',
        desc: 'You are traveling with your friends',
        icon: '🧑🏽‍🤝‍🧑🏻',
        people: 6,

    },
]

export const SelectBudgetList = [
    {
        id: '1',
        title: 'Budget',
        desc: 'Affordable trips with great value',
        icon: '💸',
        budget: 'budget',

    },
    {
        id: '2',
        title: 'Mid-Range',
        desc: 'Comfortable trips with a balance of cost and quality',
        icon: '💰',
        budget: 'mid-range',

    },
    {
        id: '3',
        title: 'Luxury',
        desc: 'High-end trips with premium experiences',
        icon: '💎',
        budget: 'luxury',

    },
]

export const AI_PROMPT='Generate Travel Plan for Location : {location}, for {totalDays} Day and {totalNights} Night for {traveler} with a {budget} budget with a Flight details , Flight Price with Booking url, Hotels options list with Hotel Name, Hotel address,Price, Hotel image url,geo coordinates, rating , description and Places to visit nearby with placeName, Place Details, Place Image Url, Geo Coordinates, ticket Pricing, Time to travel exh of the location for {totalDays} day and {totalNights} night with each day plan with best time to visit in JSON format.'