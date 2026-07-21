import { useEffect, useState } from "react";
import { getNGOs } from "../services/api";

function NGOs() {
  const [ngos, setNgos] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadNgos() {
      try {
        const data = await getNGOs();
        if (isMounted) {
          setNgos(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Unable to load NGOs right now.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadNgos();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredNgos = ngos.filter((ngo) => {
    const query = search.toLowerCase();
    return [ngo.ngo_name, ngo.city, ngo.state]
      .filter(Boolean)
      .some((value) => value.toLowerCase().includes(query));
  });

  return (
    <section className="page-section">
      <div className="section-heading">
        <p className="eyebrow">NGOs</p>
        <h2>Explore registered organizations</h2>
      </div>

      {loading && <p>Loading organizations...</p>}
      {error && <p className="status-error">{error}</p>}
      {!loading && !error && ngos.length === 0 && (
        <div className="empty-state-card">
          <h3>No organizations found yet</h3>
          <p>
            There are no NGOs available at the moment. Check back later or register your
            organization to join the network.
          </p>
        </div>
      )}

      {!loading && !error && ngos.length > 0 && (
        <div className="search-controls">
          <input
            type="search"
            placeholder="Search NGOs by name, city, or state"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="clear-search" onClick={() => setSearch("")}>Clear</button>
          )}
        </div>
      )}

      {!loading && !error && ngos.length > 0 && filteredNgos.length === 0 && (
        <div className="empty-state-card">
          <h3>No NGOs match that search.</h3>
          <p>Try another name, city, or state.</p>
        </div>
      )}

      <div className="card-list">
        {filteredNgos.map((ngo) => (
          <article key={ngo.id} className="content-card">
            <div className="card-heading">
              <h3>{ngo.ngo_name}</h3>
              <span className="tag">NGO</span>
            </div>
            <p>{ngo.description}</p>
            <div className="card-meta">
              <span>{ngo.city}, {ngo.state}</span>
              <span>{ngo.phone}</span>
            </div>
            {ngo.website && (
              <a href={ngo.website.startsWith("http") ? ngo.website : `https://${ngo.website}`} target="_blank" rel="noreferrer">
                Visit website
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default NGOs;
