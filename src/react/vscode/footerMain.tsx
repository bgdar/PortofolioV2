import { Javascript, Rust, Golang } from "../../components/codeFile";

import { useState } from "react";

const FooterMain = () => {


  return (
    <footer style={styles.footer}>
      {/* LEFT STATUS */}
      <div style={styles.left}>
        <span style={styles.item}> main</span>
        <span style={styles.item}>✖ 0</span>
        <span style={styles.item}>⚠ 0</span>
      </div>

      {/* RIGHT STATUS */}
      <div style={styles.right}>
        <span style={styles.item}>Ln 1, Col 1</span>
        <span style={styles.item}>Spaces: 2</span>
        <span style={styles.item}>UTF-8</span>
        <span style={styles.item}>TypeScript</span>
        <span style={styles.item}>🔔</span>
      </div>
    </footer>
  )
}

type StyleType = {
  footer: React.CSSProperties
  left: React.CSSProperties
  right: React.CSSProperties
  item: React.CSSProperties
}


const styles: StyleType = {
  footer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    height: "22px",
    padding: "0 8px",
    backgroundColor: "#1e1e2e",
    borderTop: "1px solid #313244",
    fontFamily: "JetBrainsMono Nerd Font, monospace",
    fontSize: "11px",
    color: "#cdd6f4",
    userSelect: "none",
  },

  left: {
    display: "flex",
    gap: "12px",
  },

  right: {
    display: "flex",
    gap: "12px",
  },

  item: {
    cursor: "pointer",
    whiteSpace: "nowrap",
  },
}
export default FooterMain;
