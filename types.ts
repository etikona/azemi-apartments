export type Property = {
  id: string; name: string; type: "Apartment" | "Commercial";
  location: string; price: number | null; area: number | null;
  bedrooms: number | null; bathrooms: number | null;
  description: string; image: string | null; status: "Available" | "Rented";
  placeholder: boolean; // true = NOT a real listing
};
