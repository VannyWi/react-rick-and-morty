import { Navigate, Route, Routes } from "react-router-dom";
import CharacterDetailPage from "../features/characters/pages/CharacterDetailPage";
import CharacterListPage from "../features/characters/pages/CharacterListPage";

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<CharacterListPage />} />
      <Route path="/characters/:id" element={<CharacterDetailPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRouter;
