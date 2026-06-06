import { Pagination } from "react-bootstrap";

export default function PaginationComponent({
  currentPage,
  totalPages,
  onPageChange,
}) {
  const handlePageChange = (page) => {
    onPageChange(page);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  return (
    <Pagination className="justify-content-center">
      <Pagination.First
        onClick={() => handlePageChange(1)}
        disabled={currentPage === 1}
        linkClassName={currentPage !== 1 && "text-dark"}
      />
      <Pagination.Prev
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        linkClassName={currentPage !== 1 && "text-dark"}
      />
      {[...Array(totalPages)].map((_, i) => (
        <Pagination.Item
          key={i + 1}
          active={i + 1 === currentPage}
          onClick={() => handlePageChange(i + 1)}
          linkClassName={
            i + 1 === currentPage
              ? "bg-dark text-white border-white"
              : "text-dark"
          }
        >
          {i + 1}
        </Pagination.Item>
      ))}
      <Pagination.Next
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage == totalPages}
        linkClassName={currentPage !== totalPages && "text-dark"}
      />
      <Pagination.Last
        onClick={() => handlePageChange(totalPages)}
        disabled={currentPage == totalPages}
        linkClassName={currentPage !== totalPages && "text-dark"}
      />
    </Pagination>
  );
}
