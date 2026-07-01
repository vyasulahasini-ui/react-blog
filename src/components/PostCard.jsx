function PostCard({ title, category, author }) {
  return (
    <div
      style={{
        width: "280px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        padding: "20px",
        margin: "15px",
        boxShadow: "0 2px 8px gray",
      }}
    >
      <h2>{title}</h2>

      <p>
        <strong>Category:</strong> {category}
      </p>

      <p>
        <strong>Author:</strong> {author}
      </p>

      <button
        style={{
          background: "#0d6efd",
          color: "white",
          border: "none",
          padding: "10px",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Read More
      </button>
    </div>
  );
}

export default PostCard;