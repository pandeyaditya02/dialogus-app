import Pagination from "@/app/components/Pagination";

export default function PaginationControls({
  currentPage,
  totalPages,
}: {
  currentPage: number;
  nextPageToken: string | null;
  prevPageToken: string | null;
  totalPages: number;
}) {
  return (
    <Pagination
      basePath="/videos"
      currentPage={currentPage}
      totalPages={totalPages}
    />
  );
}
