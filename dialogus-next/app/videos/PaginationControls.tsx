// app/videos/PaginationControls.tsx
import Link from "next/link";

const pageHref = (n: number) => (n <= 1 ? "/videos" : `/videos/page/${n}`);

export default function PaginationControls({
  currentPage,
  nextPageToken,
  prevPageToken,
  totalPages,
}: {
  currentPage: number;
  nextPageToken: string | null;
  prevPageToken: string | null;
  totalPages: number;
}) {
  // Helper to generate a range of numbers for pagination
  const generatePageNumbers = () => {
    if (totalPages <= 1) return [];

    const pages = [];
    // Show a few pages around the current page
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, currentPage + 2);

    // Adjust window if near the start
    if (currentPage < 3) {
      endPage = Math.min(totalPages, 5);
    }

    // Adjust window if near the end
    if (currentPage > totalPages - 3) {
      startPage = Math.max(1, totalPages - 4);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  const pageNumbers = generatePageNumbers();

  return (
    <div className="flex flex-col sm:flex-row justify-between items-center mt-16 gap-4">
      {/* --- PREVIOUS BUTTON --- */}
      <div className="w-full sm:w-auto">
        {currentPage > 1 ? (
          <Link
            href={pageHref(currentPage - 1)}
            className="flex items-center justify-center px-6 py-4 bg-white text-gray-900 border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-colors w-full sm:w-auto font-medium text-lg shadow-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Previous
          </Link>
        ) : (
          <div className="px-6 py-4 bg-gray-100 text-gray-400 border border-gray-200 rounded-xl w-full sm:w-auto font-medium text-lg cursor-not-allowed flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Previous
          </div>
        )}
      </div>

      {/* --- PAGE NUMBERS --- */}
      <div className="hidden md:flex items-center gap-2">
        {totalPages > 5 && currentPage > 3 && (
          <>
            <Link href={pageHref(1)} className="px-4 py-2 text-gray-500 hover:text-gray-900 transition-colors">1</Link>
            <span className="text-gray-400">...</span>
          </>
        )}
        {pageNumbers.map(number => (
          <Link
            key={number}
            href={pageHref(number)}
            className={`px-4 py-2 rounded-lg font-bold transition-colors ${currentPage === number
                ? 'bg-fuchsia-600 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
          >
            {number}
          </Link>
        ))}
        {totalPages > 5 && currentPage < totalPages - 2 && (
          <>
            <span className="text-gray-400">...</span>
            <Link href={pageHref(totalPages)} className="px-4 py-2 text-gray-500 hover:text-gray-900 transition-colors">{totalPages}</Link>
          </>
        )}
      </div>

      {/* Page indicator for mobile */}
      <div className="md:hidden text-gray-500 text-center text-lg font-medium">
        Page {currentPage} of {totalPages}
      </div>

      {/* --- NEXT BUTTON --- */}
      <div className="w-full sm:w-auto">
        {currentPage < totalPages ? (
          <Link
            href={pageHref(currentPage + 1)}
            className="flex items-center justify-center px-6 py-4 bg-white text-gray-900 border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-colors w-full sm:w-auto font-medium text-lg shadow-sm"
          >
            Next
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Link>
        ) : (
          <div className="px-6 py-4 bg-gray-100 text-gray-400 border border-gray-200 rounded-xl w-full sm:w-auto font-medium text-lg cursor-not-allowed flex items-center justify-center">
            Next
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}

