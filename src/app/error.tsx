'use client';

import ErrorPages from '@/components/ui/ErrorPages';
import './globals.css';

export default function GlobalError() {
  return (
    <html lang="en">
      <body className="bg-white text-gray-800 font-sans">
        <ErrorPages
          code="500"
          title="Oops! We had an error currently, try again later!"
        />
      </body>
    </html>
  );
}
