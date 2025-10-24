import { useAuthStore } from "./modules/auth/core/authProvider";
import LoginPage from "./modules/auth/pages/LoginPage";

function App() {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const accessToken = useAuthStore((state) => state.accessToken);

  if (isLoggedIn) {
    return <p>{accessToken}</p>;
  }

  return (
    <>
      <LoginPage />
    </>
  );
}

export default App;
