// Partie 4 : afficher un tableau avec map().
const hobbies = ["Football", "Reading", "Programming"];

export default function SimpleList() {
  return (
    <ul className="list-disc pl-6 text-lg">
      {hobbies.map((hobby, index) => (
        <li key={index}>{hobby}</li>
      ))}
    </ul>
  );
}
