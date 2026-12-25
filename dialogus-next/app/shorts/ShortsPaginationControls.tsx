import Pagination from "@/app/components/Pagination";

export default function ShortsPaginationControls({
  currentPage,
  totalPages,
}: {
  currentPage: number;
  totalPages: number;
}) {
  return (
    <Pagination
      basePath="/shorts"
      currentPage={currentPage}
      totalPages={totalPages}
    />
  );
}
