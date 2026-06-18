import HeaderRock from "./HeaderRock";
import FooterRock from "./FooterRock";

export default function Layout({ children }) {
  return (
    <>
      <HeaderRock />

      <main
        style={{
          minHeight: "80vh",
          padding: "20px",
        }}
      >
        {children}
      </main>

      <FooterRock />
    </>
  );
}