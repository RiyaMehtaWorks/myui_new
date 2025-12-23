import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="font-body">
      <Navbar />
      <div>
        <h1 className="text-4xl font-heading text-primary-500">Hello</h1>

        <p className="text-text-700 font-body">Works 🎉</p>

        <div className="bg-linear-primary-secondary ">Gradient bg</div>
      </div>
    </div>
  );
}

export default App;
