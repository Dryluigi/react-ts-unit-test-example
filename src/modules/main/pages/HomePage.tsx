import useAuthStore from "@/modules/auth/core/authStore";

function HomePage() {
  const accessToken = useAuthStore((state) => state.accessToken);
  return (
    <>
      <p>Your access token is: {accessToken}</p>
    </>
  );
}

export default HomePage;
