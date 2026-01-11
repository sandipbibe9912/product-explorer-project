export default function HeaderSkeleton() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between animate-pulse">
          
          <div className="h-7 w-40 rounded bg-gray-200 dark:bg-gray-700" />

          <div className="flex items-center gap-4">
            <div className="h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-700" />
            <div className="h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-700" />
          </div>

        </div>
      </div>
    </header>
  );
}
