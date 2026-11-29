
import Header from './components/layout/Header'
import CalculatorLayout from './components/calculator/CalculatorLayout'
import Hero  from './components/layout/Hero'

function App() {
  return (
    <div className="app-background">
      <Header />

      <main className="mx-auto w-full max-w-[1600px] px-6 py-8">

        {/* Hero Section */}
        <Hero />

        {/* Calculator and Sidebar */}
        <CalculatorLayout />

      </main>
    </div>
  )
}

export default App

