import Footer from "../components/Footer";
import HomeNav from "../components/HomeNav";



function HomeLayout ({children}) {


  return (
    <>
      <HomeNav />
        <main>
            {children}
        </main>
      <Footer />
    </>
  )
}

export default HomeLayout;