import type { Property } from "@/types";
// Photos are real; price/area/rooms are NOT provided yet. placeholder:true = details pending from the client.
const base = { location: "Gjilan, Kosovo", price: null, area: null, bedrooms: null, bathrooms: null, status: "Available" as const, placeholder: true };
export const properties: Property[] = [
  { ...base, id: "property-1", name: "Banesë e mobiluar", type: "Apartment", image: "/images/interior.webp", description: "Hapësirë e ndritshme me kuzhinë të pajisur. Detajet me kërkesë." },
  { ...base, id: "property-2", name: "Lokal në katin përdhesë", type: "Commercial", image: "/images/brick-aerial.webp", description: "Lokal me vitrina të mëdha, pranë parkingut. Detajet me kërkesë." },
  { ...base, id: "property-3", name: "Banesa në qendër", type: "Apartment", image: "/images/mall-street.webp", description: "Objekt modern me ballkone, afër qendrës tregtare. Detajet me kërkesë." },
  { ...base, id: "property-4", name: "Banesa me pamje nga qyteti", type: "Apartment", image: "/images/mall-aerial.webp", description: "Objekt me pamje të gjerë nga Gjilani. Detajet me kërkesë." },
  { ...base, id: "property-5", name: "Banesa me ballkone të gjera", type: "Apartment", image: "/images/street.webp", description: "Objekt me ballkone të mëdha. Detajet me kërkesë." },
  { ...base, id: "property-6", name: "Banesa në rrugën kryesore", type: "Apartment", image: "/images/aerial-road.webp", description: "Objekt me qasje të lehtë dhe parking. Detajet me kërkesë." },
];
