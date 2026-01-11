'use client';

interface Props {
  error: Error;
  reset: () => void;
}

export default function ProductError({ error, reset }: Props) {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h2 className="text-xl font-semibold mb-2">
        Something went wrong
      </h2>
      <p className="text-gray-600 mb-4">
        {error.message}
      </p>
      <button
        onClick={reset}
        className="px-4 py-2 border rounded"
      >
        Try again
      </button>
    </div>
  );
}
