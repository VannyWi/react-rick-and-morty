const API_URL = "https://rickandmortyapi.com/api/character";

export async function fetchCharacters(page = 1) {
  try {
    const response = await fetch(`${API_URL}?page=${page}`);

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("No se encontraron personajes para esta pagina.");
      }

      throw new Error("No se pudo cargar la lista de personajes.");
    }

    const data = await response.json();

    return {
      info: data.info,
      results: data.results ?? [],
    };
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error("No hay conexion con la API de Rick and Morty.", {
        cause: error,
      });
    }

    throw error;
  }
}

export async function fetchCharacterById(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`);

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("No se encontro el personaje seleccionado.");
      }

      throw new Error("No se pudo cargar el detalle del personaje.");
    }

    return response.json();
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error("No hay conexion con la API de Rick and Morty.", {
        cause: error,
      });
    }

    throw error;
  }
}
