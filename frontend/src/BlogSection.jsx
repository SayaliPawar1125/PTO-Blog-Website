
import { useState, useEffect } from "react";
import axios from "axios";
import { ArrowUpRight, CalendarDays, LoaderCircle, RefreshCw } from "lucide-react";

import researchImage from "./assets/pharma-research.jpg";
import techImage from "./assets/healthcare-tech.jpg";
import innovationImage from "./assets/medical-innovation.jpg";
import industryImage from "./assets/pharmaceutical-industry.jpg";
import businessImage from "./assets/healthcare-business.jpg";

const articleImages = {
  1: researchImage,
  2: techImage,
  3: innovationImage,
  4: industryImage,
  5: businessImage
};

const categories = [
  "All",
  "Research",
  "Technology",
  "Innovation",
  "Industry",
  "Trade"
];

const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

function BlogSection({ searchTerm = "" }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchArticles = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(`${API_URL}/api/posts`);

      const posts = response.data.posts || [];

      const formattedArticles = posts.map((post) => ({
        ...post,
        image: articleImages[post.id] || researchImage,
        featured: post.id === 1
      }));

      setArticles(formattedArticles);

    } catch (err) {
      console.error("Failed to fetch articles:", err);

      setError(
        "Unable to load articles. Please check your connection and try again."
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const formatDate = (date) => {
    if (!date) return "";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "2-digit"
    });
  };

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      activeCategory === "All" ||
      article.category === activeCategory;

    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      article.title?.toLowerCase().includes(search) ||
      article.excerpt?.toLowerCase().includes(search) ||
      article.category?.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="blog-section" id="articles">
      <div className="section-container">

        <div className="blog-heading-row">
          <div>
            <span className="eyebrow dark-eyebrow">
              THE PTO JOURNAL
            </span>

            <h2>
              Knowledge for a
              <span> changing industry.</span>
            </h2>

            <p>
              Perspectives, developments and ideas from across
              the pharmaceutical and healthcare ecosystem.
            </p>
          </div>

          <div className="article-count">
            <strong>
              {String(filteredArticles.length).padStart(2, "0")}
            </strong>
            <span>ARTICLES</span>
          </div>
        </div>

        <div className="category-filter">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? "category-btn active"
                  : "category-btn"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {loading && (
          <div className="empty-state">
            <LoaderCircle
              size={32}
              className="loading-icon"
            />
            <h3>Loading articles...</h3>
            <p>Please wait while we fetch the latest insights.</p>
          </div>
        )}

        {!loading && error && (
          <div className="empty-state">
            <h3>Something went wrong</h3>
            <p>{error}</p>

            <button
              onClick={fetchArticles}
              className="reset-filter"
            >
              <RefreshCw size={15} />
              Try again
            </button>
          </div>
        )}

        {!loading && !error && filteredArticles.length > 0 && (
          <div className="articles-grid">
            {filteredArticles.map((article, index) => (
              <article
                className={`article-card ${
                  index === 0 &&
                  activeCategory === "All" &&
                  !searchTerm.trim()
                    ? "featured-card"
                    : ""
                }`}
                key={article.id}
              >
                <a href="#newsletter" className="article-image">
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                  />

                  <span className="article-category">
                    {article.category}
                  </span>
                </a>

                <div className="article-content">

                  <div className="article-date">
                    <CalendarDays size={14} />
                    {formatDate(article.date)}
                  </div>

                  <h3>{article.title}</h3>

                  <p>{article.excerpt}</p>

                  <a
                    href="#newsletter"
                    className="article-link"
                  >
                    Read article
                    <ArrowUpRight size={17} />
                  </a>

                </div>
              </article>
            ))}
          </div>
        )}

        {!loading && !error && filteredArticles.length === 0 && (
          <div className="empty-state">
            <h3>No articles found</h3>

            <p>
              Try another search term or choose a different category.
            </p>

            <button
              onClick={() => setActiveCategory("All")}
              className="reset-filter"
            >
              View all articles
            </button>
          </div>
        )}

        <div className="blog-bottom">
          <span>
            INSIGHTFUL CONTENT. INDUSTRY PERSPECTIVES.
          </span>

          <a href="#newsletter">
            Stay informed
            <ArrowUpRight size={16} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default BlogSection;
