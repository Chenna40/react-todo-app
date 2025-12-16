<form onSubmit={handleSubmit} style={{ marginBottom: "20px", display: "flex", justifyContent: "center" }}>
  <input
    type="text"
    value={task}
    onChange={(e) => setTask(e.target.value)}
    placeholder="Enter a new task"
    style={{ padding: "10px", width: "70%", borderRadius: "5px", border: "1px solid #ccc" }}
  />
  <button type="submit" style={{ padding: "10px 15px", marginLeft: "10px", borderRadius: "5px" }}>
    Add
  </button>
</form>
