import { Drink } from "../types/Types";

const img = (n: number) => `https://picsum.photos/seed/cafe${n}/400/400`;
export const DRINKS: Drink[] = [
  {
    id: "1",
    name: "Cà phê sữa đá",
    category: "Cà phê",
    price: 25000,
    rating: 8.5,
    image: img(1),
    isAvailable: true,
  },
  {
    id: "2",
    name: "Bạc xỉu",
    category: "Cà phê",
    price: 29000,
    rating: 8.2,
    image: img(2),
    isAvailable: true,
  },
  {
    id: "3",
    name: "Cappuccino",
    category: "Cà phê",
    price: 33000,
    rating: 9.0,
    image: img(3),
    isAvailable: true,
  },
  {
    id: "4",
    name: "Cà phê đen",
    category: "Cà phê",
    price: 20000,
    rating: 7.8,
    image: img(4),
    isAvailable: true,
  },
  {
    id: "5",
    name: "Trà đào cam sả",
    category: "Trà trái cây",
    price: 35000,
    rating: 9.2,
    image: img(5),
    isAvailable: true,
  },
  {
    id: "6",
    name: "Trà vải",
    category: "Trà trái cây",
    price: 32000,
    rating: 8.0,
    image: img(6),
    isAvailable: false,
  },
  {
    id: "7",
    name: "Matcha latte",
    category: "Matcha",
    price: 45000,
    rating: 8.8,
    image: img(7),
    isAvailable: false,
  },
  {
    id: "8",
    name: "Sinh tố bơ",
    category: "Sinh tố",
    price: 40000,
    rating: 8.6,
    image: img(8),
    isAvailable: true,
  },
  {
    id: "9",
    name: "Nước cam ép",
    category: "Nước ép",
    price: 30000,
    rating: 7.5,
    image: img(9),
    isAvailable: true,
  },
];

export const loadDrinks = (): Promise<Drink[]> =>
  new Promise((resolve) => {
    setTimeout(() => resolve([...DRINKS]), 800);
  });