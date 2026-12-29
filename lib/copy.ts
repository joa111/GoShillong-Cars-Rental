import { site } from "@/lib/site";

export const copy = {
    hero: {
        label: "Shillong, Meghalaya — 1,496 m",
        title: "Self-drive car rental in Shillong",
        body: "Pick up in Nongrim Hills, or have the car delivered anywhere in Meghalaya. Open 24 hours.",
        primary: "Message us on WhatsApp",
        secondary: "See the cars",
    },
    fleet: {
        label: "Fleet",
        title: "The cars",
        intro: "Daily rates are listed on each car. Hourly and weekly rentals are available too. Message us for the price.",
        ratePlaceholder: "Rate on WhatsApp",
        empty: "Message us on WhatsApp for available cars",
        hourlyWeekly: "Hourly and weekly rentals available. Ask on WhatsApp for the price.",
        datesNote: "We confirm dates on WhatsApp.",
    },
    how: {
        label: "How it works",
        title: "Three steps, no portal.",
        steps: [
            { title: "Choose a car", body: "Browse the cars and pick one. Rates are per day." },
            { title: "Send us your dates", body: "Message pick-up date, time and return date on WhatsApp. We confirm the car and the advance deposit." },
            { title: "Collect it, or we bring it", body: "Pick the car up, or have it delivered anywhere in Meghalaya. Keep your driving licence and ID ready." },
        ],
    },
    before: {
        label: "Before you come",
        title: "What to bring",
        linkText: "Read the full rental terms",
    },
    closing: {
        title: "Tell us your dates.",
        body: "We are open 24 hours, every day. Message or call.",
        primary: "Message us on WhatsApp",
        call: "Call us",
        directions: "Get directions",
        pickupPending: "Pick-up point shared when you book.",
    },
    reviews: {
        title: "From our customers",
        linkText: "See all reviews on Google",
    },
    contact: {
        title: "Contact",
        intro: "WhatsApp is the easiest way to book. You can also call or email.",
        deliveryNote: "We deliver and collect anywhere in Meghalaya.",
    },
    meta: {
        home: {
            title: "Self-Drive Car Rental in Shillong | GoShillong Cars Rental",
            description: "Self-drive car rental in Shillong with daily rates and no kilometre limit. Delivery within Meghalaya, open 24 hours. Book on WhatsApp.",
        },
        cars: {
            title: "Self-Drive Cars on Rent in Shillong | GoShillong Cars Rental",
            description: "Browse self-drive cars on rent in Shillong from GoShillong Cars Rental. Daily rates, hourly and weekly on request. Message us on WhatsApp.",
        },
        how: {
            title: "How Self-Drive Car Rental Works | GoShillong Cars Rental",
            description: "Choose a self-drive car from GoShillong Cars Rental, send your dates on WhatsApp, collect it or have it delivered anywhere in Meghalaya.",
        },
        terms: {
            title: "Rental Terms and FAQ | GoShillong Cars Rental",
            description: "Minimum age, documents, deposit, fuel, cancellation and late return rules for GoShillong Cars Rental.",
        },
        contact: {
            title: `Contact Us in Nongrim Hills, Shillong | ${site.name}`,
            description: `WhatsApp, call or email ${site.name} in Nongrim Hills, Shillong. Open 24 hours, every day.`,
        },
        meghalaya: {
            title: `Self-Drive Car Rental in Meghalaya | ${site.name}`,
            description: "Self-drive car rental in Meghalaya with delivery and drop-off within the state, no kilometre limit, and 24-hour booking on WhatsApp.",
        },
    },
    whatsapp: {
        general: "Hi GoShillong, I'd like to rent a car.\nPick-up date:\nReturn date:\nPick-up time:",
        car: (name: string) => `Hi GoShillong, I'd like to rent the ${name}.\nPick-up date:\nReturn date:\nPick-up time:\nPick-up or delivery:`,
    },
};