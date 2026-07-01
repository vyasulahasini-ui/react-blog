import "./App.css";
import { useState } from "react";

import Header from "./components/Header";
import Search from "./components/Search";
import PostCard from "./components/PostCard";
import Footer from "./components/Footer";

import posts from "./posts.json";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredPosts = posts.filter((post) => {
    const matchSearch = post.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" || post.category === category;

    return matchSearch && matchCategory;
  });

  return (
    <div>

      <Header />

      <Search search={search} setSearch={setSearch} />

      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>All</option>
          <option>React</option>
          <option>HTML</option>
          <option>CSS</option>
          <option>JavaScript</option>
        </select>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {filteredPosts.map((post) => (
          <PostCard
            key={post.id}
            title={post.title}
            category={post.category}
            author={post.author}
          />
        ))}
      </div>

      <Footer />

    </div>
  );
}

export default App;