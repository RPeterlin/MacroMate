import Footer from "../../components/LandingPage/Footer";
import Navbar from "../../components/Navbar";

export default function HomePageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar variant="landingPage" />
      {children}
      <Footer />
    </>
  );
}
