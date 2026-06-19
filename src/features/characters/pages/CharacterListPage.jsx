import { useEffect, useState } from "react";
import CharacterCard from "../components/CharacterCard";
import CharacterPagination from "../components/CharacterPagination";
import { fetchCharacters } from "../fetch/characters";

function CharacterListPage() {
  const [loading, setLoading] = useState(true);
  const [characters, setCharacters] = useState([]);
  const [error, setError] = useState("");
  const [info, setInfo] = useState(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    let ignore = false;

    async function loadCharacters() {
      setLoading(true);
      setError("");

      try {
        const data = await fetchCharacters(page);

        if (!ignore) {
          setCharacters(data.results);
          setInfo(data.info);
        }
      } catch (fetchError) {
        if (!ignore) {
          setCharacters([]);
          setInfo(null);
          setError(fetchError.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadCharacters();

    return () => {
      ignore = true;
    };
  }, [page]);

  return (
    <section className="container pb-5">
      {loading ? (
        <div className="alert alert-secondary" role="status">
          Cargando personajes...
        </div>
      ) : error ? (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      ) : (
        <div className="row g-4">
          {characters.map((character) => (
            <div className="col-sm-6 col-lg-4" key={character.id}>
              <CharacterCard character={character} />
            </div>
          ))}
        </div>
      )}

      {!loading && !error && (
        <div className="mt-4">
          <CharacterPagination
            page={page}
            pages={info?.pages}
            setPage={setPage}
            hasNext={Boolean(info?.next)}
          />
        </div>
      )}
    </section>
  );
}

export default CharacterListPage;
