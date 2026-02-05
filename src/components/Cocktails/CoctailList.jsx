const CoctailList = ({ data, title }) => {
  return (
    <div className="popular">
      <h2>Most popular {title}:</h2>

      <ul>
        {data.map(({ name, country, detail, price }) => (
          <li key={name}>
            <div className="md:me-28">
              <h3>{name}</h3>
              <p>
                {country} | {detail}
              </p>
            </div>
            <span>— {price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CoctailList;
