export default function Animal({ animal }) {
  return (
    <li className="animal-item">
      <button>
        <img src={animal.image.src} alt={animal.image.alt} />
        <h3>{animal.name}</h3>
        <p>{animal.description}</p>
      </button>
    </li>
  );
}