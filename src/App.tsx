import Calculator from "./components/Calculator";

function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#c5e4e7] px-4 py-12">
      <img
        src="/images/logo.svg"
        alt="Splitter"
        className="mb-10 h-auto w-24"
      />
      <Calculator />
    </main>
  );
}

export default App;
