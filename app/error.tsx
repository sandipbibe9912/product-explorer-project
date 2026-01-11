'use client';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorProps) {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center border rounded-lg p-6">
        <h1 className="text-2xl font-semibold mb-2">
          Something went wrong
        </h1>

        <p className="text-gray-600 mb-6">
          An unexpected error occurred. Please try again.
        </p>

        {process.env.NODE_ENV === 'development' && (
          <pre className="text-left text-sm bg-gray-100 p-3 rounded mb-4 overflow-auto">
            {error.message}
          </pre>
        )}

        <button
          onClick={reset}
          className="px-4 py-2 border rounded hover:bg-gray-100 transition"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
