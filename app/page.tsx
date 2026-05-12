import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <main className="flex flex-col items-center justify-center text-center px-8 py-16">
        <h1 className="text-6xl font-bold text-gray-900 dark:text-white mb-6">
          Welcome to Tours App
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-2xl">
          Discover amazing destinations and unforgettable experiences. 
          Browse our collection of carefully curated tours around the world.
        </p>
        <Link
          href="/tours"
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl"
        >
          Explore Tours
        </Link>
      </main>
    </div>
  );
}
