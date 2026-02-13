import Animal from "./components/Animal";
import { AVAILABLE_ANIMALS } from "./data.js";

function App() {
  return (
    <>
      <header>
        <h1>AnimalPicker</h1>
        <p>Which animal would you like to see?</p>
      </header>
      <main>
        <section className="animals-category">
          <ul className="animals">
            {AVAILABLE_ANIMALS.map((animal) => (
              <Animal key={animal.id} animal={animal} />
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}

export default App;
