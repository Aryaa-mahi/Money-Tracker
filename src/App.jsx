import './App.css';

function App() {
  return (
    <main>
      <h1>
        $400<span>.00</span>
      </h1>

      <form>
        <div className="basic-info">
          <input
            type="text"
            placeholder="+200 New Samsung TV"
          />

          <input type="datetime-local" />
        </div>

        <div className="description">
          <input
            type="text"
            placeholder="Description"
          />
        </div>

        <button type="submit">
          Add New Transaction
        </button>
      </form>

      <div className="transactions">
        <div className="transaction">
          <div className="left">
            <div className="name">
              New Samsung TV
            </div>

            <div className="description">
              It was time for a new TV
            </div>
          </div>

          <div className="right">
            <div className="price">
              $500
            </div>

            <div className="datetime">
              2022-10-11 10:50
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;