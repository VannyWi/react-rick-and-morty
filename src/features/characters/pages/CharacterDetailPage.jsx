import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CharacterCard from "../components/CharacterCard";
import { fetchCharacterById } from "../fetch/characters";

function CharacterDetailPage() {
  const { id } = useParams();
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function loadCharacter() {
      setLoading(true);
      setError("");

      try {
        const data = await fetchCharacterById(id);

        if (!ignore) {
          setCharacter(data);
        }
      } catch (fetchError) {
        if (!ignore) {
          setCharacter(null);
          setError(fetchError.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadCharacter();

    return () => {
      ignore = true;
    };
  }, [id]);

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
        <div className="row justify-content-center">
          <div className="col-sm-8 col-md-6 col-lg-4">
            <CharacterCard character={character} showDetailButton={false} />
          </div>
        </div>
      )}
    </section>
  );
}

export default CharacterDetailPage;
