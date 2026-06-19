import { Link } from "react-router-dom";

function getStatusView(status) {
  if (status === "Alive") {
    return { className: "text-danger", icon: "♥" };
  }

  if (status === "Dead") {
    return { className: "text-light", icon: "☠" };
  }

  return { className: "text-warning", icon: "?" };
}

function CharacterCard({ character, showDetailButton = true }) {
  const statusView = getStatusView(character.status);

  return (
    <article className="character-card h-100 rounded-3 overflow-hidden">
      <img
        src={character.image}
        alt={character.name}
        className="character-card__image"
      />
      <div className="p-3">
        <h2 className="h4 fw-bold mb-3">{character.name}</h2>

        <div className="d-flex justify-content-between gap-3 small mb-2">
          <p className="mb-0">
            Gender: <strong>{character.gender}</strong>
          </p>
          <p className="mb-0">
            Status:{" "}
            <span className={statusView.className} aria-label={character.status}>
              {statusView.icon}
            </span>
          </p>
        </div>

        <p className="small mb-2">
          Species: <strong>{character.species}</strong>
        </p>
        <p className="small mb-2">
          Origin: <strong>{character.origin?.name}</strong>
        </p>
        <p className="small mb-0">
          Location: <strong>{character.location?.name}</strong>
        </p>

        {showDetailButton && (
          <Link
            className="btn btn-primary btn-sm w-100 mt-3"
            to={`/characters/${character.id}`}
          >
            Ver detalle
          </Link>
        )}
      </div>
    </article>
  );
}

export default CharacterCard;
