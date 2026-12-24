"use client";

import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/utils/supabase/client";

const STORAGE_KEY = "hashel_admin_blogs";

const INITIAL_BLOGS = [
  {
    id: "seed-1",
    title: "What to Check Before Buying a Grade 5 Japanese Import",
    category: "Buyer Guide",
    status: "published",
    excerpt:
      "Auction sheets, rust checks, and mileage verification explained in plain English.",
    content:
      "Every Japanese import arrives with an auction sheet detailing bodywork, interior condition, and service history. Always cross-check the chassis number and confirm odometer records before committing.",
    created_at: new Date("2026-12-01").toISOString(),
  },
  {
    id: "seed-2",
    title: "Lexus IS 300h vs IS 200t: Which Import Fits You?",
    category: "Comparisons",
    status: "draft",
    excerpt:
      "Comparing hybrid fuel economy against turbocharged performance for UK driving.",
    content:
      "The IS 300h delivers effortless hybrid refinement and low running costs, while the turbocharged IS 200t appeals to drivers looking for sharper throttle response.",
    created_at: new Date("2026-12-10").toISOString(),
  },
];

const EMPTY_FORM = {
  title: "",
  category: "Buyer Guide",
  status: "draft",
  excerpt: "",
  content: "",
};

export default function AdminBlogManager() {
  const [blogs, setBlogs] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [source, setSource] = useState("loading");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadBlogs() {
      try {
        const supabase = createClient();
        const { data, error: fetchError } = await supabase
          .from("blogs")
          .select("*")
          .order("created_at", { ascending: false });

        if (!fetchError && Array.isArray(data)) {
          if (active) {
            setBlogs(data);
            setSource("supabase");
          }
          return;
        }
      } catch {
        // Fall through to localStorage
      }

      if (!active) return;
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          setBlogs(JSON.parse(saved));
        } else {
          setBlogs(INITIAL_BLOGS);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_BLOGS));
        }
      } catch {
        setBlogs(INITIAL_BLOGS);
      }
      setSource("local");
    }

    loadBlogs();
    return () => {
      active = false;
    };
  }, []);

  const persistLocal = (nextBlogs) => {
    setBlogs(nextBlogs);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextBlogs));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError("");
    setNotice("");
  };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setNotice("");

    const title = form.title.trim();
    const content = form.content.trim();
    if (!title || !content) {
      setError("Please enter both a blog title and body content.");
      return;
    }

    setSaving(true);
    const payload = {
      title,
      category: form.category.trim() || "News",
      status: form.status === "published" ? "published" : "draft",
      excerpt: form.excerpt.trim() || content.slice(0, 140),
      content,
    };

    try {
      if (source === "supabase") {
        const supabase = createClient();
        if (editingId) {
          const { data, error: updateError } = await supabase
            .from("blogs")
            .update({ ...payload, updated_at: new Date().toISOString() })
            .eq("id", editingId)
            .select()
            .single();
          if (updateError) throw updateError;
          setBlogs((prev) => prev.map((b) => (b.id === editingId ? data : b)));
          setNotice("Blog post updated.");
        } else {
          const { data, error: insertError } = await supabase
            .from("blogs")
            .insert(payload)
            .select()
            .single();
          if (insertError) throw insertError;
          setBlogs((prev) => [data, ...prev]);
          setNotice("Blog post created.");
        }
      } else {
        if (editingId) {
          const next = blogs.map((b) =>
            b.id === editingId
              ? { ...b, ...payload, updated_at: new Date().toISOString() }
              : b
          );
          persistLocal(next);
          setNotice("Blog post updated (saved locally).");
        } else {
          const newPost = {
            id: `local-${Date.now()}`,
            ...payload,
            created_at: new Date().toISOString(),
          };
          persistLocal([newPost, ...blogs]);
          setNotice("Blog post created (saved locally).");
        }
      }
      resetForm();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save blog post.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (blog) => {
    setEditingId(blog.id);
    setForm({
      title: blog.title || "",
      category: blog.category || "Buyer Guide",
      status: blog.status || "draft",
      excerpt: blog.excerpt || "",
      content: blog.content || "",
    });
    setError("");
    setNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this blog post? This cannot be undone.")) return;
    setError("");
    setNotice("");

    try {
      if (source === "supabase") {
        const supabase = createClient();
        const { error: deleteError } = await supabase.from("blogs").delete().eq("id", id);
        if (deleteError) throw deleteError;
        setBlogs((prev) => prev.filter((b) => b.id !== id));
      } else {
        persistLocal(blogs.filter((b) => b.id !== id));
      }
      if (editingId === id) resetForm();
      setNotice("Blog post deleted.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete blog post.");
    }
  };

  const handleToggleStatus = async (blog) => {
    const nextStatus = blog.status === "published" ? "draft" : "published";
    setError("");
    setNotice("");

    try {
      if (source === "supabase") {
        const supabase = createClient();
        const { data, error: updateError } = await supabase
          .from("blogs")
          .update({ status: nextStatus, updated_at: new Date().toISOString() })
          .eq("id", blog.id)
          .select()
          .single();
        if (updateError) throw updateError;
        setBlogs((prev) => prev.map((b) => (b.id === blog.id ? data : b)));
      } else {
        persistLocal(
          blogs.map((b) => (b.id === blog.id ? { ...b, status: nextStatus } : b))
        );
      }
      setNotice(`Post marked as ${nextStatus}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update status.");
    }
  };

  const filteredBlogs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return blogs.filter((b) => {
      const matchesStatus = statusFilter === "all" || b.status === statusFilter;
      const matchesQuery =
        !q ||
        (b.title || "").toLowerCase().includes(q) ||
        (b.category || "").toLowerCase().includes(q) ||
        (b.excerpt || "").toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [blogs, search, statusFilter]);

  return (
    <div className="admin-grid">
      <div className="panel">
        <div className="panel__head">
          <h2>{editingId ? "Edit blog post" : "Create new blog post"}</h2>
          <span className={`pill ${source === "supabase" ? "pill--ok" : "pill--muted"}`}>
            {source === "supabase"
              ? "Synced with Supabase"
              : source === "loading"
                ? "Loading..."
                : "Local preview mode"}
          </span>
        </div>

        <form className="panel__form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="blog-title">Title *</label>
            <input
              id="blog-title"
              name="title"
              type="text"
              placeholder="e.g. Top 5 Japanese Imports Under £25,000"
              value={form.title}
              onChange={handleChange}
              disabled={saving}
              required
            />
          </div>

          <div className="panel__row">
            <div className="field">
              <label htmlFor="blog-category">Category</label>
              <select
                id="blog-category"
                name="category"
                value={form.category}
                onChange={handleChange}
                disabled={saving}
              >
                <option value="Buyer Guide">Buyer Guide</option>
                <option value="Comparisons">Comparisons</option>
                <option value="Showroom News">Showroom News</option>
                <option value="Maintenance">Maintenance</option>
                <option value="Imports">Imports</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="blog-status">Status</label>
              <select
                id="blog-status"
                name="status"
                value={form.status}
                onChange={handleChange}
                disabled={saving}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
          </div>

          <div className="field">
            <label htmlFor="blog-excerpt">Short excerpt</label>
            <input
              id="blog-excerpt"
              name="excerpt"
              type="text"
              placeholder="One-line summary shown on blog cards"
              value={form.excerpt}
              onChange={handleChange}
              disabled={saving}
            />
          </div>

          <div className="field">
            <label htmlFor="blog-content">Content *</label>
            <textarea
              id="blog-content"
              name="content"
              rows={6}
              placeholder="Write your full article here..."
              value={form.content}
              onChange={handleChange}
              disabled={saving}
              required
            />
          </div>

          {error && <p className="field__error">{error}</p>}
          {notice && <p className="panel__notice">{notice}</p>}

          <div className="panel__actions">
            <button type="submit" className="btn btn--crimson" disabled={saving}>
              {saving ? "Saving..." : editingId ? "Update post" : "Publish / Save post"}
            </button>
            {editingId && (
              <button type="button" className="btn btn--outline-dark" onClick={resetForm}>
                Cancel edit
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="panel">
        <div className="panel__head">
          <h2>All blog posts ({filteredBlogs.length})</h2>
          <div className="panel__filters">
            <input
              type="search"
              placeholder="Search posts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search blog posts"
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by status"
            >
              <option value="all">All</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </div>

        {filteredBlogs.length === 0 ? (
          <p className="panel__empty">No blog posts match your filter yet.</p>
        ) : (
          <div className="blog-list">
            {filteredBlogs.map((blog) => (
              <article className="blog-item" key={blog.id}>
                <div className="blog-item__top">
                  <span className="pill pill--muted">{blog.category}</span>
                  <span
                    className={`pill ${
                      blog.status === "published" ? "pill--ok" : "pill--warn"
                    }`}
                  >
                    {blog.status}
                  </span>
                </div>
                <h3>{blog.title}</h3>
                <p>{blog.excerpt}</p>
                <div className="blog-item__actions">
                  <button
                    type="button"
                    className="btn-mini"
                    onClick={() => handleEdit(blog)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn-mini"
                    onClick={() => handleToggleStatus(blog)}
                  >
                    {blog.status === "published" ? "Move to Draft" : "Publish"}
                  </button>
                  <button
                    type="button"
                    className="btn-mini btn-mini--danger"
                    onClick={() => handleDelete(blog.id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
