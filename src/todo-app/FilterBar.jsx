<button
  onClick={() => setFilter("all")}
  style={{
    marginRight: "10px",
    padding: "5px 10px",
    borderRadius: "5px",
    border: filter === "all" ? "2px solid #007bff" : "1px solid #ccc",
    background: filter === "all" ? "#007bff" : "#fff",
    color: filter === "all" ? "#fff" : "#000",
    cursor: "pointer"
  }}
>
  All
</button>
