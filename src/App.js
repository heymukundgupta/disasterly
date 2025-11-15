import React, { useState } from "react";

export default function DisasterManagementApp() {
  const [currentPage, setCurrentPage] = useState("landing");
  const [alerts] = useState([
    {
      id: 1,
      type: "Wildfire",
      location: "Northern District",
      severity: "High",
      lat: 37.7749,
      lng: -122.4194,
    },
    {
      id: 2,
      type: "Flood",
      location: "Riverside Area",
      severity: "Medium",
      lat: 37.7849,
      lng: -122.4094,
    },
    {
      id: 3,
      type: "Earthquake",
      location: "Downtown",
      severity: "Critical",
      lat: 37.7649,
      lng: -122.4294,
    },
  ]);

  const styles = {
    // Landing Page Styles
    landingContainer: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #fff5f5 0%, #ffe8e8 100%)",
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    header: {
      backgroundColor: "#ffffff",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      padding: "1rem 0",
    },
    nav: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "0 2rem",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    logo: {
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
    },
    logoIcon: {
      width: "32px",
      height: "32px",
      color: "#dc2626",
    },
    logoText: {
      fontSize: "1.5rem",
      fontWeight: "bold",
      color: "#111827",
    },
    navLinks: {
      display: "flex",
      alignItems: "center",
      gap: "2rem",
    },
    navLink: {
      color: "#374151",
      textDecoration: "none",
      transition: "color 0.3s",
    },
    emergencyBtn: {
      backgroundColor: "#dc2626",
      color: "white",
      border: "none",
      padding: "0.5rem 1.5rem",
      borderRadius: "25px",
      cursor: "pointer",
      fontWeight: "600",
      transition: "background-color 0.3s",
    },
    hero: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "5rem 2rem",
      textAlign: "center",
    },
    heroTitle: {
      fontSize: "3.5rem",
      fontWeight: "bold",
      color: "#111827",
      marginBottom: "1rem",
      lineHeight: "1.2",
    },
    heroTitleAccent: {
      color: "#dc2626",
    },
    heroSubtitle: {
      fontSize: "1.25rem",
      color: "#6b7280",
      maxWidth: "700px",
      margin: "0 auto 2rem",
      lineHeight: "1.6",
    },
    ctaButton: {
      backgroundColor: "#dc2626",
      color: "white",
      border: "none",
      padding: "1rem 2rem",
      borderRadius: "25px",
      fontSize: "1.125rem",
      fontWeight: "600",
      cursor: "pointer",
      boxShadow: "0 10px 25px rgba(220, 38, 38, 0.3)",
      transition: "all 0.3s",
      display: "inline-block",
    },
    featuresGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: "2rem",
      maxWidth: "1200px",
      margin: "5rem auto",
      padding: "0 2rem",
    },
    featureCard: {
      backgroundColor: "white",
      padding: "2rem",
      borderRadius: "16px",
      boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
      transition: "box-shadow 0.3s",
    },
    featureIcon: {
      width: "64px",
      height: "64px",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: "1rem",
    },
    featureTitle: {
      fontSize: "1.25rem",
      fontWeight: "bold",
      color: "#111827",
      marginBottom: "0.5rem",
    },
    featureDescription: {
      color: "#6b7280",
      lineHeight: "1.6",
    },
    statsContainer: {
      background: "linear-gradient(135deg, #dc2626 0%, #ea580c 100%)",
      borderRadius: "16px",
      padding: "3rem",
      maxWidth: "1200px",
      margin: "5rem auto",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
      gap: "2rem",
      color: "white",
    },
    statItem: {
      textAlign: "center",
    },
    statNumber: {
      fontSize: "2.5rem",
      fontWeight: "bold",
      marginBottom: "0.5rem",
    },
    statLabel: {
      color: "#fecaca",
      fontSize: "0.875rem",
    },

    // Map Page Styles
    mapContainer: {
      minHeight: "100vh",
      backgroundColor: "#f9fafb",
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    mapHeader: {
      backgroundColor: "white",
      boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      borderBottom: "1px solid #e5e7eb",
    },
    backButton: {
      backgroundColor: "transparent",
      border: "none",
      color: "#6b7280",
      cursor: "pointer",
      fontSize: "1rem",
      padding: "0.5rem",
      transition: "color 0.3s",
    },
    statusBadge: {
      backgroundColor: "#d1fae5",
      padding: "0.5rem 1rem",
      borderRadius: "25px",
      fontSize: "0.875rem",
      fontWeight: "500",
      color: "#065f46",
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
    },
    mapContent: {
      maxWidth: "1400px",
      margin: "0 auto",
      padding: "2rem",
      display: "grid",
      gridTemplateColumns: "1fr 2fr",
      gap: "1.5rem",
    },
    sidebar: {
      display: "flex",
      flexDirection: "column",
      gap: "1rem",
    },
    alertsCard: {
      backgroundColor: "white",
      borderRadius: "12px",
      boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
      padding: "1.5rem",
    },
    alertsTitle: {
      fontSize: "1.25rem",
      fontWeight: "bold",
      color: "#111827",
      marginBottom: "1rem",
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
    },
    alertItem: {
      padding: "1rem",
      borderRadius: "8px",
      marginBottom: "0.75rem",
      cursor: "pointer",
      transition: "box-shadow 0.3s",
    },
    alertCritical: {
      backgroundColor: "#fef2f2",
      borderLeft: "4px solid #dc2626",
    },
    alertHigh: {
      backgroundColor: "#fff7ed",
      borderLeft: "4px solid #ea580c",
    },
    alertMedium: {
      backgroundColor: "#fefce8",
      borderLeft: "4px solid #eab308",
    },
    alertHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "start",
    },
    alertType: {
      fontWeight: "bold",
      color: "#111827",
    },
    alertLocation: {
      fontSize: "0.875rem",
      color: "#6b7280",
      marginTop: "0.25rem",
    },
    severityBadge: {
      fontSize: "0.75rem",
      fontWeight: "600",
      padding: "0.25rem 0.5rem",
      borderRadius: "4px",
      color: "white",
    },
    emergencyCard: {
      background: "linear-gradient(135deg, #dc2626 0%, #ea580c 100%)",
      borderRadius: "12px",
      boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
      padding: "1.5rem",
      color: "white",
    },
    emergencyTitle: {
      fontWeight: "bold",
      marginBottom: "0.5rem",
    },
    contactList: {
      fontSize: "0.875rem",
      display: "flex",
      flexDirection: "column",
      gap: "0.5rem",
    },
    contactItem: {
      display: "flex",
      justifyContent: "space-between",
    },
    mapCard: {
      backgroundColor: "white",
      borderRadius: "12px",
      boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
      padding: "1.5rem",
      height: "600px",
    },
    mapHeader2: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "1rem",
    },
    mapTitle: {
      fontSize: "1.25rem",
      fontWeight: "bold",
      color: "#111827",
    },
    locationBtn: {
      backgroundColor: "#dc2626",
      color: "white",
      border: "none",
      padding: "0.5rem 1rem",
      borderRadius: "8px",
      cursor: "pointer",
      fontSize: "0.875rem",
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
      transition: "background-color 0.3s",
    },
    mapDisplay: {
      width: "100%",
      height: "520px",
      background: "linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)",
      borderRadius: "8px",
      position: "relative",
      overflow: "hidden",
    },
    mapGrid: {
      position: "absolute",
      inset: 0,
      opacity: 0.2,
      display: "grid",
      gridTemplateColumns: "repeat(8, 1fr)",
      gridTemplateRows: "repeat(8, 1fr)",
    },
    gridCell: {
      border: "1px solid #9ca3af",
    },
    marker: {
      position: "absolute",
      animation: "pulse 2s infinite",
    },
    markerIcon: {
      width: "48px",
      height: "48px",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
    },
    markerLabel: {
      marginTop: "0.5rem",
      backgroundColor: "white",
      padding: "0.25rem 0.75rem",
      borderRadius: "25px",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      fontSize: "0.75rem",
      fontWeight: "600",
      whiteSpace: "nowrap",
    },
    legend: {
      position: "absolute",
      bottom: "1rem",
      right: "1rem",
      backgroundColor: "white",
      padding: "1rem",
      borderRadius: "8px",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    },
    legendTitle: {
      fontSize: "0.75rem",
      fontWeight: "bold",
      marginBottom: "0.5rem",
    },
    legendItem: {
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
      fontSize: "0.75rem",
      marginBottom: "0.5rem",
    },
    legendDot: {
      width: "12px",
      height: "12px",
      borderRadius: "50%",
    },
  };

  const LandingPage = () => (
    <div style={styles.landingContainer}>
      <header style={styles.header}>
        <nav style={styles.nav}>
          <div style={styles.logo}>
            <svg
              style={styles.logoIcon}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
            <span style={styles.logoText}>Disasterly</span>
          </div>
          <div style={styles.navLinks}>
            <a href="#features" style={styles.navLink}>
              Features
            </a>
            <a href="#about" style={styles.navLink}>
              About
            </a>
            <button style={styles.emergencyBtn}>Emergency</button>
          </div>
        </nav>
      </header>

      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>
          Disasterly.
          <br />
          <span style={styles.heroTitleAccent}>Stay Informed.</span>
        </h1>
        <p style={styles.heroSubtitle}>
          Real-time disaster tracking and emergency response coordination.
          Monitor incidents, receive alerts, and connect with emergency services
          instantly.
        </p>
        <button
          style={styles.ctaButton}
          onClick={() => setCurrentPage("map")}
          onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
          onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
        >
          View Live Map →
        </button>
      </section>

      <div style={styles.featuresGrid}>
        <div style={styles.featureCard}>
          <div style={{ ...styles.featureIcon, backgroundColor: "#fef2f2" }}>
            <svg
              style={{ width: "32px", height: "32px", color: "#dc2626" }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </div>
          <h3 style={styles.featureTitle}>Live Tracking</h3>
          <p style={styles.featureDescription}>
            Monitor disasters in real-time with interactive maps and
            location-based alerts.
          </p>
        </div>

        <div style={styles.featureCard}>
          <div style={{ ...styles.featureIcon, backgroundColor: "#fff7ed" }}>
            <svg
              style={{ width: "32px", height: "32px", color: "#ea580c" }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
          </div>
          <h3 style={styles.featureTitle}>Instant Alerts</h3>
          <p style={styles.featureDescription}>
            Receive immediate notifications about emergencies in your area.
          </p>
        </div>

        <div style={styles.featureCard}>
          <div style={{ ...styles.featureIcon, backgroundColor: "#fef2f2" }}>
            <svg
              style={{ width: "32px", height: "32px", color: "#dc2626" }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </div>
          <h3 style={styles.featureTitle}>Community Support</h3>
          <p style={styles.featureDescription}>
            Connect with emergency services and coordinate with your community.
          </p>
        </div>
      </div>

      <div style={styles.statsContainer}>
        <div style={styles.statItem}>
          <div style={styles.statNumber}>24/7</div>
          <div style={styles.statLabel}>Monitoring</div>
        </div>
        <div style={styles.statItem}>
          <div style={styles.statNumber}>1000+</div>
          <div style={styles.statLabel}>Active Users</div>
        </div>
        <div style={styles.statItem}>
          <div style={styles.statNumber}>50+</div>
          <div style={styles.statLabel}>Cities Covered</div>
        </div>
        <div style={styles.statItem}>
          <div style={styles.statNumber}>99.9%</div>
          <div style={styles.statLabel}>Uptime</div>
        </div>
      </div>
    </div>
  );

  const MapPage = () => (
    <div style={styles.mapContainer}>
      <header style={styles.mapHeader}>
        <nav style={styles.nav}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <button
              style={styles.backButton}
              onClick={() => setCurrentPage("landing")}
            >
              ← Back
            </button>
            <div style={styles.logo}>
              <svg
                style={{ width: "24px", height: "24px", color: "#dc2626" }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
              <span style={{ fontSize: "1.25rem", fontWeight: "bold" }}>
                Disasterly
              </span>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <div style={styles.statusBadge}>
              <span>●</span>
              <span>System Active</span>
            </div>
            <button style={styles.emergencyBtn}>Emergency</button>
          </div>
        </nav>
      </header>

      <div style={styles.mapContent}>
        <div style={styles.sidebar}>
          <div style={styles.alertsCard}>
            <h2 style={styles.alertsTitle}>
              <svg
                style={{ width: "20px", height: "20px" }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
              Active Alerts
            </h2>
            <div>
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  style={{
                    ...styles.alertItem,
                    ...(alert.severity === "Critical"
                      ? styles.alertCritical
                      : alert.severity === "High"
                        ? styles.alertHigh
                        : styles.alertMedium),
                  }}
                >
                  <div style={styles.alertHeader}>
                    <div>
                      <div style={styles.alertType}>{alert.type}</div>
                      <div style={styles.alertLocation}>{alert.location}</div>
                    </div>
                    <span
                      style={{
                        ...styles.severityBadge,
                        backgroundColor:
                          alert.severity === "Critical"
                            ? "#dc2626"
                            : alert.severity === "High"
                              ? "#ea580c"
                              : "#eab308",
                      }}
                    >
                      {alert.severity}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={styles.emergencyCard}>
            <h3 style={styles.emergencyTitle}>Emergency Contacts</h3>
            <div style={styles.contactList}>
              <div style={styles.contactItem}>
                <span>Fire Department:</span>
                <span style={{ fontFamily: "monospace" }}>911</span>
              </div>
              <div style={styles.contactItem}>
                <span>Medical Emergency:</span>
                <span style={{ fontFamily: "monospace" }}>911</span>
              </div>
              <div style={styles.contactItem}>
                <span>Disaster Hotline:</span>
                <span style={{ fontFamily: "monospace" }}>1-800-SAFE</span>
              </div>
            </div>
          </div>
        </div>

        <div style={styles.mapCard}>
          <div style={styles.mapHeader2}>
            <h2 style={styles.mapTitle}>Live Tracking Map</h2>
            <button style={styles.locationBtn}>
              <svg
                style={{ width: "16px", height: "16px" }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                />
              </svg>
              My Location
            </button>
          </div>

          <div style={styles.mapDisplay}>
            <div style={styles.mapGrid}>
              {[...Array(64)].map((_, i) => (
                <div key={i} style={styles.gridCell}></div>
              ))}
            </div>

            {alerts.map((alert, idx) => (
              <div
                key={alert.id}
                style={{
                  ...styles.marker,
                  top: `${30 + idx * 20}%`,
                  left: `${25 + idx * 15}%`,
                }}
              >
                <div
                  style={{
                    ...styles.markerIcon,
                    backgroundColor:
                      alert.severity === "Critical"
                        ? "#dc2626"
                        : alert.severity === "High"
                          ? "#ea580c"
                          : "#eab308",
                  }}
                >
                  <svg
                    style={{ width: "24px", height: "24px", color: "white" }}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                  </svg>
                </div>
                <div style={styles.markerLabel}>{alert.type}</div>
              </div>
            ))}

            <div style={styles.legend}>
              <div style={styles.legendTitle}>Severity</div>
              <div style={styles.legendItem}>
                <div
                  style={{ ...styles.legendDot, backgroundColor: "#dc2626" }}
                ></div>
                <span>Critical</span>
              </div>
              <div style={styles.legendItem}>
                <div
                  style={{ ...styles.legendDot, backgroundColor: "#ea580c" }}
                ></div>
                <span>High</span>
              </div>
              <div style={styles.legendItem}>
                <div
                  style={{ ...styles.legendDot, backgroundColor: "#eab308" }}
                ></div>
                <span>Medium</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );

  return currentPage === "landing" ? <LandingPage /> : <MapPage />;
}
