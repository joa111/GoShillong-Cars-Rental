// Approximate route distances and drive times from Shillong; confirm exact figures with the client before launch.
export type Route = { slug: string; name: string; distance: string; time: string; note: string; carType: string };

export const routes: Route[] = [
    {
        slug: "umiam-lake", name: "Umiam Lake", distance: "approx. 16 km", time: "30-40 min",
        note: "Close enough for an evening. A short drive from the city, with a lake and hills around it.",
        carType: "Any car"
    },
    {
        slug: "laitlum", name: "Laitlum Canyons", distance: "approx. 20 km", time: "about 1 hr",
        note: "Open views from the edge of the plateau. A short trip that fits a half day.",
        carType: "Any car"
    },
    {
        slug: "cherrapunji", name: "Cherrapunji (Sohra)", distance: "approx. 55 km", time: "1 hr 45 min - 2 hr",
        note: "Waterfalls and wide views. Start early, because mornings are usually clearer than afternoons.",
        carType: "Any car; an SUV is more comfortable"
    },
    {
        slug: "mawlynnong", name: "Mawlynnong", distance: "approx. 90 km", time: "2 hr 30 min - 3 hr",
        note: "A village known for its clean lanes, with living root bridges nearby. Plan a full day.",
        carType: "Any car"
    },
    {
        slug: "dawki", name: "Dawki and Shnongpdeng", distance: "approx. 80-95 km", time: "about 3 hr",
        note: "A long descent to the river. Leave early and check the weather before you go.",
        carType: "SUV or 4x4 recommended"
    },
];