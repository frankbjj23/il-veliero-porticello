export const siteUrl = "https://ilvelieroporticello.com";
const placeId = "ChIJJ6wKfAjjGRMReaFJXp_FxX8";

export const mapsUrl =
  `https://www.google.com/maps/search/?api=1&query=Il%20Veliero%20Porticello&query_place_id=${placeId}`;
export const writeReviewUrl = `https://search.google.com/local/writereview?placeid=${placeId}`;

// Manual snapshot. Verify the score against the Maps listing before refreshing.
export const googleRating = { score: "4,6", checked: "dicembre 2026" };

// Five-star Google excerpts cross-checked at https://restaurantguru.it/Il-veliero-Porticello
export const reviews = [
  {
    author: "Mattia",
    lang: "it",
    quote: "Personale fantastico, cibo buonissimo, c'è una vista spettacolare",
  },
  {
    author: "Rishi Kotadia",
    lang: "en",
    quote: "10/10 best cocktails in the area, with even better service.",
  },
];
