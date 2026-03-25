import { client } from "@/config/client";

export interface Review {
  id: number;
  name: string;
  date: string;
  rating: 5;
  text: string;
}

export const reviewsSummary = {
  totalReviews: 9,
  averageRating: 5.0,
  fiveStarPercentage: 100,
  googleReviewUrl: "#",
};

export const reviews: Review[] = [
  {
    id: 1,
    name: "Luca Martin",
    date: "5 months ago",
    rating: 5,
    text: "The driveway looks absolutely stunning! The paving was laid perfectly, and the finish is smooth and even. The workers were polite, worked efficiently, and cleaned up thoroughly after finishing. It has completely changed the appearance of my home. I couldn't recommend them enough for quality paving services.",
  },
  {
    id: 2,
    name: "Jesus Antonio Pavez Molina",
    date: "5 months ago",
    rating: 5,
    text: "Absolutely delighted with the driveway installation. The whole process was smooth, communication was clear, and the end result looks amazing. The paving is neat, durable, and really boosts the overall look of the property. Fantastic workmanship from a friendly, professional team.",
  },
  {
    id: 3,
    name: "Mel",
    date: "4 years ago",
    rating: 5,
    text: "The Dultex team were very professional and hard working. They were very considerate of others in the street when undertaking the works. We are very pleased with the quality of the finish and the service provided. Would very much recommend to others.",
  },
  {
    id: 4,
    name: "Victoria Montecinos",
    date: "5 months ago",
    rating: 5,
    text: "From the initial consultation to the completed driveway, the service was exceptional. The paving work is flawless and adds great curb appeal to my home. The team was tidy, respectful, and kept me updated throughout the project.",
  },
  {
    id: 5,
    name: "Renato Paz",
    date: "5 months ago",
    rating: 5,
    text: "The driveway looks better than I ever imagined. The paving is neat, smooth, and clearly built to last. The workers were friendly, reliable, and respectful of my property. The transformation is incredible. Highly recommended!",
  },
  {
    id: 6,
    name: "Jorge Myers",
    date: "4 months ago",
    rating: 5,
    text: "Fantastic paving service with outstanding results. My garden patio is now a lovely place to relax, and the workmanship is excellent. The workers were skilled, efficient, and kept everything tidy.",
  },
  {
    id: 7,
    name: "Julian Juarez",
    date: "5 months ago",
    rating: 5,
    text: "I am so impressed with the quality of the paving work. The crew was professional, efficient, and worked hard to ensure everything looked perfect. The finished result exceeded my expectations.",
  },
  {
    id: 8,
    name: "Ahmad Yar",
    date: "a year ago",
    rating: 5,
    text: "Absolutely love my new resin driveway! The finish is smooth, durable, and looks amazing. The team was professional, arrived on time, and worked efficiently. Highly recommend their services!",
  },
];
