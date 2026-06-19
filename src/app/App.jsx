import Menu from "../common/components/Menu";
import AppRouter from "../router/AppRouter";

function App() {
  return (
    <div className="app-shell min-vh-100 text-white">
      <Menu />
      <main className="py-4">
        <AppRouter />
      </main>
    </div>
  );
}

export default App;
