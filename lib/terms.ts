export type Term = { id: string; title: string; summary: string; body: string };

// Source: client, 15 Dec 2026. Do not add policy the client hasn't stated.
// TODO (client): confirm cancellation tiers, late fee per hour, delivery charge, and whether foreign guests can rent.
export const terms: Term[] = [
    {
        id: "age", title: "Minimum age",
        summary: "21 or older.",
        body: "Drivers must be at least 21 years old."
    },
    {
        id: "documents", title: "Documents",
        summary: "Valid driving licence and a valid Indian ID.",
        body: "Bring a valid driving licence and any valid Indian ID when you collect the car."
    },
    {
        id: "deposit", title: "Advance deposit",
        summary: "Required. The amount depends on the car.",
        body: "An advance deposit is required for every rental. The amount depends on the car, and we confirm it on WhatsApp before you book."
    },
    {
        id: "fuel", title: "Fuel",
        summary: "Return it at the level you got it.",
        body: "Return the car with the same fuel level it had at pick-up."
    },
    {
        id: "distance", title: "Distance",
        summary: "No kilometre limit.",
        body: "There is no kilometre limit on our rentals."
    },
    {
        id: "outside", title: "Leaving Meghalaya",
        summary: "Ask us first.",
        body: "If you plan to take the car outside Meghalaya, ask us before you book so we can confirm it for your trip."
    },
    {
        id: "delivery", title: "Delivery and drop-off",
        summary: "Anywhere in Meghalaya.",
        body: "We can deliver the car to you and collect it at the end, within Meghalaya only. Message us for the delivery charge."
    },
    {
        id: "cancellation", title: "Cancellation",
        summary: "Allowed. Refund depends on notice.",
        body: "You can cancel a booking. What you get back depends on how many hours before pick-up you cancel. Ask us for the details when you book."
    },
    {
        id: "insurance", title: "Insurance and damage",
        summary: "Cars are insured. Ask at pick-up.",
        body: "Our cars are insured. For the damage and insurance policy, ask us when you pick up the car."
    },
    {
        id: "late", title: "Late return",
        summary: "Tell us before the return time.",
        body: "If you will be late, tell us before your return time. Late hours are charged per hour."
    },
];

export const beforeYouCome = [
    "Be 21 or older",
    "A valid driving licence",
    "A valid Indian ID",
    "An advance deposit (amount depends on the car)",
    "Return the car with the same fuel level",
];