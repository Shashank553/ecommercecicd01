return (
  <>
    <div>
      <a href="https://react.dev" target="_blank">
        <img src={reactLogo} className="logo react" alt="React logo" />
      </a>
      <a href="https://react.dev" target="_blank">
        <img src={reactLogo} className="logo react" alt="React logo" />
      </a>
    </div>
    <h1>Vite + React</h1>
    <h2>Hi This is GIT ACTION EXPERIMENT</h2>
    <div className="card">
      <button onClick={() => setCount((count) => count + 1)}>
        count is {count}
      </button>
    </div>
    <p className="read-the-docs">
      Edit <code>src/App.jsx</code> and save to test HMR
    </p>
  </>
)
