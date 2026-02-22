import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Settings() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await axios.get("/settings");
        if (res.data && res.data.success) setSettings(res.data.settings);
        else setError("Failed to load settings");
      } catch (err) {
        console.error(err);
        setError("Server error while loading settings");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <div>Loading settings...</div>;
  if (!settings) return <div>Error: {error || "No settings"}</div>;

  // handle input changes
  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setSettings((s) => ({ ...s, [name]: type === "number" ? Number(value) : value }));
  };

  const toggleTheme = () => {
    setSettings((s) => ({ ...s, theme: s.theme === "dark" ? "light" : "dark" }));
  };

  const handleSave = async () => {
    setSaving(true);
    setError("");
    try {
      const res = await axios.post("/settings", settings);
      if (!res.data?.success) throw new Error("Save failed");
      setSettings(res.data.settings);
      // optional: apply theme to document body immediately
      document.body.dataset.theme = res.data.settings.theme;
    } catch (err) {
      console.error(err);
      setError("Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ maxWidth: 800, margin: "24px auto", padding: 12 }}>
      <h2>Settings</h2>

      <section style={{ marginBottom: 16 }}>
        <h3>Appearance</h3>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span>Theme:</span>
          <button onClick={toggleTheme}>
            Switch to {settings.theme === "dark" ? "Light" : "Dark"}
          </button>
          <span style={{ marginLeft: 12 }}>Current: <strong>{settings.theme}</strong></span>
        </div>
      </section>

      <section style={{ marginBottom: 16 }}>
        <h3>Milk Prices</h3>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <label>
            Default rate (₹):
            <input
              type="number"
              name="default_rate"
              value={settings.default_rate}
              onChange={handleChange}
              style={{ marginLeft: 8 }}
            />
          </label>

        </div>
      </section>

      <section style={{ marginBottom: 16 }}>
        <h3>Business Info</h3>
        <div style={{ display: "flex", gap: 10 }}>
          <input
            name="business_name"
            value={settings.business_name}
            onChange={handleChange}
            placeholder="Business name"
          />
          <input
            name="owner_phone"
            value={settings.owner_phone}
            onChange={handleChange}
            placeholder="Owner phone"
          />
        </div>
      </section>

      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <button onClick={handleSave} disabled={saving}>
          {saving ? "Saving..." : "Save settings"}
        </button>
        {settings.last_updated && (
          <small>Last updated: {new Date(settings.last_updated).toLocaleString()}</small>
        )}
      </div>

      {error && <div style={{ color: "red", marginTop: 12 }}>{error}</div>}
    </div>
  );
}
