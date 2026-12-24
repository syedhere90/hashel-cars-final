"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";

const STORAGE_KEY = "hashel_submitted_cars";

const EMPTY_CAR = {
  make: "",
  model: "",
  trim: "",
  year: "2022",
  mileage: "",
  fuel: "Hybrid",
  transmission: "Automatic",
  price: "",
  description: "",
};

export default function SubmitCarForm({ userId, userEmail }) {
  const [form, setForm] = useState(EMPTY_CAR);
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [submissions, setSubmissions] = useState([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    async function loadSubmissions() {
      try {
        const supabase = createClient();
        const { data, error: fetchError } = await supabase
          .from("car_submissions")
          .select("*")
          .eq("user_id", userId)
          .order("created_at", { ascending: false });
        if (!fetchError && Array.isArray(data)) {
          if (active) setSubmissions(data);
          return;
        }
      } catch {
        // Fallback to localStorage
      }
      if (!active) return;
      try {
        const saved = localStorage.getItem(`${STORAGE_KEY}_${userId}`);
        if (saved) setSubmissions(JSON.parse(saved));
      } catch {
        // Ignore
      }
    }
    loadSubmissions();
    return () => {
      active = false;
    };
  }, [userId]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError("");
    setNotice("");
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    setError("");
    setNotice("");
    if (!file) {
      setImageFile(null);
      setPreviewUrl("");
      return;
    }
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file (JPG, PNG, or WebP).");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be smaller than 5 MB.");
      return;
    }
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setNotice("");

    if (!form.make.trim() || !form.model.trim() || !form.price.trim()) {
      setError("Please fill in Make, Model, and Asking Price.");
      return;
    }
    if (!imageFile) {
      setError("Please upload a photo of the vehicle.");
      return;
    }

    setSaving(true);
    let imageUrl = previewUrl;
    let savedToSupabase = false;

    try {
      const supabase = createClient();

      // Upload image to Supabase Storage bucket `car-images` if available
      const safeName = `${userId}/${Date.now()}-${imageFile.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
      const { error: uploadError } = await supabase.storage
        .from("car-images")
        .upload(safeName, imageFile, { cacheControl: "3600", upsert: false });

      if (!uploadError) {
        const { data: publicData } = supabase.storage
          .from("car-images")
          .getPublicUrl(safeName);
        if (publicData?.publicUrl) imageUrl = publicData.publicUrl;
      }

      const payload = {
        user_id: userId,
        user_email: userEmail,
        make: form.make.trim(),
        model: form.model.trim(),
        trim: form.trim.trim(),
        year: Number(form.year) || 2022,
        mileage: form.mileage.trim(),
        fuel: form.fuel,
        transmission: form.transmission,
        price: form.price.trim(),
        description: form.description.trim(),
        image_url: uploadError ? null : imageUrl,
        status: "pending",
      };

      const { data, error: insertError } = await supabase
        .from("car_submissions")
        .insert(payload)
        .select()
        .single();

      if (!insertError && data) {
        setSubmissions((prev) => [data, ...prev]);
        savedToSupabase = true;
      }
    } catch {
      // Fallback below
    }

    if (!savedToSupabase) {
      // Save locally so the user still gets instant feedback before running SQL setup
      const localEntry = {
        id: `local-${Date.now()}`,
        make: form.make.trim(),
        model: form.model.trim(),
        trim: form.trim.trim(),
        year: Number(form.year) || 2022,
        mileage: form.mileage.trim(),
        fuel: form.fuel,
        transmission: form.transmission,
        price: form.price.trim(),
        description: form.description.trim(),
        image_url: previewUrl,
        status: "pending",
        created_at: new Date().toISOString(),
      };
      const next = [localEntry, ...submissions];
      setSubmissions(next);
      try {
        localStorage.setItem(`${STORAGE_KEY}_${userId}`, JSON.stringify(next));
      } catch {
        // Ignore
      }
    }

    setForm(EMPTY_CAR);
    setImageFile(null);
    setPreviewUrl("");
    event.target.reset();
    setNotice(
      savedToSupabase
        ? "Vehicle submitted! Our showroom team will review your listing shortly."
        : "Vehicle saved in local preview mode. Run supabase_updates.sql in Supabase to persist uploads."
    );
    setSaving(false);
  };

  return (
    <div className="submit-car-wrap">
      <div className="panel">
        <div className="panel__head">
          <h2>Submit a New Car</h2>
          <span className="pill pill--muted">Details + Image Upload</span>
        </div>

        <form className="panel__form" onSubmit={handleSubmit}>
          <div className="panel__row">
            <div className="field">
              <label htmlFor="car-make">Make *</label>
              <input
                id="car-make"
                name="make"
                type="text"
                placeholder="e.g. Lexus"
                value={form.make}
                onChange={handleChange}
                disabled={saving}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="car-model">Model *</label>
              <input
                id="car-model"
                name="model"
                type="text"
                placeholder="e.g. IS 300h"
                value={form.model}
                onChange={handleChange}
                disabled={saving}
                required
              />
            </div>
          </div>

          <div className="panel__row">
            <div className="field">
              <label htmlFor="car-trim">Trim / Variant</label>
              <input
                id="car-trim"
                name="trim"
                type="text"
                placeholder="e.g. F Sport"
                value={form.trim}
                onChange={handleChange}
                disabled={saving}
              />
            </div>
            <div className="field">
              <label htmlFor="car-year">Year</label>
              <input
                id="car-year"
                name="year"
                type="number"
                min="1980"
                max="2027"
                value={form.year}
                onChange={handleChange}
                disabled={saving}
              />
            </div>
          </div>

          <div className="panel__row">
            <div className="field">
              <label htmlFor="car-mileage">Mileage</label>
              <input
                id="car-mileage"
                name="mileage"
                type="text"
                placeholder="e.g. 18,200 miles"
                value={form.mileage}
                onChange={handleChange}
                disabled={saving}
              />
            </div>
            <div className="field">
              <label htmlFor="car-price">Asking Price *</label>
              <input
                id="car-price"
                name="price"
                type="text"
                placeholder="e.g. €24,995"
                value={form.price}
                onChange={handleChange}
                disabled={saving}
                required
              />
            </div>
          </div>

          <div className="panel__row">
            <div className="field">
              <label htmlFor="car-fuel">Fuel Type</label>
              <select
                id="car-fuel"
                name="fuel"
                value={form.fuel}
                onChange={handleChange}
                disabled={saving}
              >
                <option value="Hybrid">Hybrid</option>
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="Electric">Electric</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="car-transmission">Transmission</label>
              <select
                id="car-transmission"
                name="transmission"
                value={form.transmission}
                onChange={handleChange}
                disabled={saving}
              >
                <option value="Automatic">Automatic</option>
                <option value="Manual">Manual</option>
              </select>
            </div>
          </div>

          <div className="field">
            <label htmlFor="car-image">Vehicle Image * (JPG, PNG, WebP — max 5 MB)</label>
            <input
              id="car-image"
              name="image"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              disabled={saving}
              className="file-input"
              required
            />
            {previewUrl && (
              <div className="upload-preview">
                <img src={previewUrl} alt="Selected vehicle preview" />
                <span>{imageFile?.name}</span>
              </div>
            )}
          </div>

          <div className="field">
            <label htmlFor="car-description">Description &amp; Notes</label>
            <textarea
              id="car-description"
              name="description"
              rows={3}
              placeholder="Auction grade, service history, features, condition..."
              value={form.description}
              onChange={handleChange}
              disabled={saving}
            />
          </div>

          {error && <p className="field__error">{error}</p>}
          {notice && <p className="panel__notice">{notice}</p>}

          <button type="submit" className="btn btn--crimson btn--full" disabled={saving}>
            {saving ? "Submitting vehicle..." : "Submit New Car"}
          </button>
        </form>
      </div>

      {submissions.length > 0 && (
        <div className="panel">
          <div className="panel__head">
            <h2>Your submitted cars ({submissions.length})</h2>
          </div>
          <div className="submission-list">
            {submissions.map((car) => (
              <article className="submission-item" key={car.id}>
                {car.image_url && (
                  <img
                    src={car.image_url}
                    alt={`${car.make} ${car.model}`}
                    className="submission-item__img"
                  />
                )}
                <div className="submission-item__body">
                  <div className="blog-item__top">
                    <strong>
                      {car.year} {car.make} {car.model} {car.trim}
                    </strong>
                    <span className="pill pill--warn">{car.status || "pending"}</span>
                  </div>
                  <p className="submission-item__meta">
                    {car.price} · {car.mileage || "Mileage TBC"} · {car.fuel} ·{" "}
                    {car.transmission}
                  </p>
                  {car.description && <p>{car.description}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
