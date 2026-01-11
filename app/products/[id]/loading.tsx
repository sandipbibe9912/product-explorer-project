import HeaderSkeleton from "@/components/Skeletons/HeaderSkeleton";

export default function LoadingProduct() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <HeaderSkeleton />
      <div className="mx-auto max-w-5xl px-4 py-8 animate-pulse">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="h-96 rounded-xl bg-gray-200 dark:bg-gray-800" />
          <div className="space-y-4">
            <div className="h-6 w-3/4 rounded bg-gray-200 dark:bg-gray-700" />
            <div className="h-4 w-1/4 rounded bg-gray-200 dark:bg-gray-700" />
            <div className="h-5 w-1/3 rounded bg-gray-200 dark:bg-gray-700" />
            <div className="h-20 rounded bg-gray-200 dark:bg-gray-700" />
          </div>

        </div>
      </div>
    </main>
  );
}
