import { useEffect, useState } from "react";

function NGOList() {
  const [ngos, setNgos] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/ngo/list")
        .then((res) => res.json())
        .then((data) => {
            console.log(data);
            setNgos(data);
        })
        .catch((err) => console.log(err));
}, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Registered NGOs</h1>

      {ngos.map((ngo) => (
        <div
          key={ngo.id}
          style={{
            border: "1px solid gray",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "10px",
          }}
        >
          <h2>{ngo.ngo_name}</h2>

          <p>{ngo.description}</p>

          <p>
            {ngo.city}, {ngo.state}
          </p>

          <p>{ngo.phone}</p>

          <a href={ngo.website} target="_blank" rel="noreferrer">
            {ngo.website}
          </a>
        </div>
      ))}
    </div>
  );
}

export default NGOList;