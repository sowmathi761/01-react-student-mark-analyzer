function ResultCard({ result }) {
  return (
 
    <div className="result">
      <h2>{result.name}</h2>

      <p>Tamil: {result.tamil} / 100</p>
      <p>English: {result.english} / 100</p>
      <p>Maths: {result.maths} / 100</p>
      <p>Science: {result.science} / 100</p>
      <p>Social Science: {result.social} / 100</p>

      <hr />

      <p>Total: {result.total} / 500</p>
      <p>Average: {result.average.toFixed(2)}</p>
      <h3>Grade: {result.grade}</h3>
    </div>
  );
}



export default ResultCard;
