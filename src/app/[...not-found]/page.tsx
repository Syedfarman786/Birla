// app/[...not-found]/page.tsx
import { notFound } from 'next/navigation';

export default function NotFound() {
  notFound(); // Triggers the 404 page
}