function CharacterPagination({ page, pages, setPage, hasNext }) {
  return (
    <header className="d-flex justify-content-between align-items-center mb-4">
      <p className="mb-0">
        Pagina: {page} {pages ? `de ${pages}` : ""}
      </p>

      <div className="d-flex gap-2">
        <button
          className="btn btn-outline-light btn-sm"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Anterior
        </button>
        <button
          className="btn btn-primary btn-sm"
          disabled={!hasNext}
          onClick={() => setPage(page + 1)}
        >
          Siguiente
        </button>
      </div>
    </header>
  );
}

export default CharacterPagination;
