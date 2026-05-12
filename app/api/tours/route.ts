import { NextResponse } from 'next/server';
import { Tour } from '@/types/tour';

const DUMMY_TOURS: Tour[] = [
  {
    id: '1',
    name: 'The Great Pyramids Explorer',
    description: 'Discover the ancient wonders of Egypt with guided tours of the pyramids, sphinx, and local museums. Experience the rich history and culture of this magnificent civilization.',
    duration: 7,
    price: 1299,
    location: 'Cairo, Egypt',
    image: 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?w=800',
    maxGroupSize: 15,
    difficulty: 'medium',
  },
  {
    id: '2',
    name: 'Northern Lights Adventure',
    description: 'Chase the aurora borealis in Iceland. Includes glacier hiking, hot springs, and stunning natural landscapes. A truly magical winter experience.',
    duration: 5,
    price: 1899,
    location: 'Reykjavik, Iceland',
    image: 'https://images.unsplash.com/photo-1579033461380-adb47c3eb938?w=800',
    maxGroupSize: 10,
    difficulty: 'hard',
  },
  {
    id: '3',
    name: 'Tropical Paradise Escape',
    description: 'Relax on pristine beaches, snorkel in crystal-clear waters, and explore vibrant coral reefs. Perfect for those seeking sun, sand, and serenity.',
    duration: 10,
    price: 2499,
    location: 'Maldives',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800',
    maxGroupSize: 20,
    difficulty: 'easy',
  },
  {
    id: '4',
    name: 'Amazon Rainforest Expedition',
    description: 'Immerse yourself in the biodiversity of the Amazon. Wildlife spotting, indigenous village visits, and jungle trekking await the adventurous traveler.',
    duration: 8,
    price: 1799,
    location: 'Manaus, Brazil',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800',
    maxGroupSize: 12,
    difficulty: 'hard',
  },
  {
    id: '5',
    name: 'Tokyo Cultural Journey',
    description: 'Experience the perfect blend of ancient tradition and modern innovation. Visit temples, enjoy authentic cuisine, and explore the bustling streets of Tokyo.',
    duration: 6,
    price: 1599,
    location: 'Tokyo, Japan',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
    maxGroupSize: 18,
    difficulty: 'easy',
  },
  {
    id: '6',
    name: 'Swiss Alps Hiking Tour',
    description: 'Trek through breathtaking mountain scenery, stay in cozy alpine villages, and breathe in the fresh mountain air. A paradise for hiking enthusiasts.',
    duration: 9,
    price: 2199,
    location: 'Interlaken, Switzerland',
    image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800',
    maxGroupSize: 14,
    difficulty: 'medium',
  },
];

export async function GET() {
  try {
    // Simulate a slight delay as if fetching from a database
    await new Promise((resolve) => setTimeout(resolve, 100));

    return NextResponse.json({
      success: true,
      results: DUMMY_TOURS.length,
      data: DUMMY_TOURS,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to fetch tours',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
