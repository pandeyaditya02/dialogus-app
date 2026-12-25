import Pagination from "@/app/components/Pagination";

interface Props {
  currentPage: number;
  totalPages: number;
}

export default function InsightsPaginationControls({
  currentPage,
  totalPages,
}: Props) {
  return (
    <Pagination
      basePath="/insights"
      currentPage={currentPage}
      totalPages={totalPages}
    />
  );
}
