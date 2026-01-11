export function ProductCardSkeleton() {
  return (
    <div className="relative border border-gray-200 dark:border-gray-700 rounded-xl p-4 flex flex-col bg-white dark:bg-gray-800 shadow-sm animate-pulse">
      <div className="absolute top-3 right-3 h-6 w-6 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
      <div className="rounded-md h-52 w-full bg-gray-200 dark:bg-gray-700 mb-4"></div>
      <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
      <div className="h-4 w-2/3 bg-gray-200 dark:bg-gray-700 rounded mb-4"></div>
      <div className="h-5 w-1/4 bg-gray-200 dark:bg-gray-700 rounded"></div>
    </div>
  );
}
