import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <Navbar />

      <div
        style={{
          textAlign: "center",
          padding: "80px",
        }}
      >
        <h1>NGO AI HUB</h1>

        <h2>AI Powered NGO Management System</h2>

        <p>
          Connecting NGOs, Volunteers and Donors through Artificial
          Intelligence.
        </p>

        <br />

        <a href="/register-ngo">

            <button>
                Register NGO
           </button>
 
        </a>

        <button>
          Become Volunteer
        </button>
      </div>
    </>
  );
}

export default Home;