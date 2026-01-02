import { useState } from "react";

function MarksForm({ setResult }) {
  const [name, setName] = useState("");
  const [tamil, setTamil] = useState("");
  const [english, setEnglish] = useState("");
  const [maths, setMaths] = useState("");
  const [science, setScience] = useState("");
  const [social, setSocial] = useState("");
  const [error, setError] = useState("");

  const analyze = () => {
    if (
      tamil > 100 ||
      english > 100 ||
      maths > 100 ||
      science > 100 ||
      social > 100
    ) {
      setError("Enter marks below 100");
      return;
    }

    setError("");

    const total =
      Number(tamil) +
      Number(english) +
      Number(maths) +
      Number(science) +
      Number(social);

    const average = total / 5;

    let grade = "Fail";
    if (average >= 90) grade = "A";
    else if (average >= 75) grade = "B";
    else if (average >= 50) grade = "C";

    setResult({
      name,
      tamil,
      english,
      maths,
      science,
      social,
      total,
      average,
      grade
    });
  };

  return (
    <div className="form">
      <input placeholder="Student Name" onChange={e => setName(e.target.value)} />
      <input placeholder="Tamil" onChange={e => setTamil(e.target.value)} />
      <input placeholder="English" onChange={e => setEnglish(e.target.value)} />
      <input placeholder="Maths" onChange={e => setMaths(e.target.value)} />
      <input placeholder="Science" onChange={e => setScience(e.target.value)} />
      <input
        placeholder="Social Science"
        onChange={e => setSocial(e.target.value)}
      />

      {error && <p className="error">{error}</p>}

      <button onClick={analyze}>Analyze</button>
    </div>
  );
}

export default MarksForm;
