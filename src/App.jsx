import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import SignupForm from './components/SignupForm'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <SignupForm />
      </main>
      <Footer />
    </>
  );
}

export default App;
