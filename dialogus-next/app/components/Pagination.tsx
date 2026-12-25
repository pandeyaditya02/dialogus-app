import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  basePath: string;
  currentPage: number;
  totalPages: number;
}

export default function Pagination({
  basePath,
  currentPage,
  totalPages,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pageHref = (n: number) => (n <= 1 ? basePath : `${basePath}/page/${n}`);

  const generatePageNumbers = () => {
    const pages: number[] = [];
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, currentPage + 2);

    if (currentPage < 3) {
      endPage = Math.min(totalPages, 5);
    }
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
    <nav
      aria-label="Pagination"
      className="flex flex-col sm:flex-row justify-between items-center mt-14 gap-4"
    >
      {/* Previous */}
      <div className="w-full sm:w-auto">
        {currentPage > 1 ? (
          <Link
            href={pageHref(currentPage - 1)}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-white text-zinc-900 border border-zinc-200 rounded-xl hover:bg-zinc-50 hover:border-zinc-300 transition-colors w-full sm:w-auto font-semibold text-sm shadow-sm"
          >
            <ChevronLeft size={18} aria-hidden="true" />
            <span>Previous</span>
          </Link>
        ) : (
          <span
            aria-disabled="true"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-zinc-100 text-zinc-400 border border-zinc-200 rounded-xl w-full sm:w-auto font-semibold text-sm cursor-not-allowed"
          >
            <ChevronLeft size={18} aria-hidden="true" />
            <span>Previous</span>
          </span>
        )}
      </div>

      {/* Desktop Page Numbers */}
      <div className="hidden md:flex items-center gap-1.5">
        {totalPages > 5 && currentPage > 3 && (
          <>
            <Link
              href={pageHref(1)}
              className="inline-flex items-center justify-center min-w-[44px] h-11 px-3 rounded-xl text-sm font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 transition-colors"
            >
              1
            </Link>
            <span className="text-zinc-400 px-1" aria-hidden="true">
              …
            </span>
          </>
        )}

        {pageNumbers.map((number) => (
          <Link
            key={number}
            href={pageHref(number)}
            aria-current={currentPage === number ? "page" : undefined}
            className={`inline-flex items-center justify-center min-w-[44px] h-11 px-3 rounded-xl text-sm font-bold transition-colors ${
              currentPage === number
                ? "bg-fuchsia-600 text-white shadow-sm"
                : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900"
            }`}
          >
            {number}
          </Link>
        ))}

        {totalPages > 5 && currentPage < totalPages - 2 && (
          <>
            <span className="text-zinc-400 px-1" aria-hidden="true">
              …
            </span>
            <Link
              href={pageHref(totalPages)}
              className="inline-flex items-center justify-center min-w-[44px] h-11 px-3 rounded-xl text-sm font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 transition-colors"
            >
              {totalPages}
            </Link>
          </>
        )}
      </div>

      {/* Mobile indicator */}
      <div className="md:hidden text-zinc-600 text-center text-sm font-medium">
        Page {currentPage} of {totalPages}
      </div>

      {/* Next */}
      <div className="w-full sm:w-auto">
        {currentPage < totalPages ? (
          <Link
            href={pageHref(currentPage + 1)}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-white text-zinc-900 border border-zinc-200 rounded-xl hover:bg-zinc-50 hover:border-zinc-300 transition-colors w-full sm:w-auto font-semibold text-sm shadow-sm"
          >
            <span>Next</span>
            <ChevronRight size={18} aria-hidden="true" />
          </Link>
        ) : (
          <span
            aria-disabled="true"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-zinc-100 text-zinc-400 border border-zinc-200 rounded-xl w-full sm:w-auto font-semibold text-sm cursor-not-allowed"
          >
            <span>Next</span>
            <ChevronRight size={18} aria-hidden="true" />
          </span>
        )}
      </div>
    </nav>
  );
}
