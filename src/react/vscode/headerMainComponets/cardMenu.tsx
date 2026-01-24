
import type { BottonsType } from "./types";

type PropsType = {
  buttons: BottonsType[];
};

const CardMenu = ({ buttons }: PropsType) => {
  return (
    <div style={styles.cardMenu}>
      {buttons.map((btn, index) => (
        <button key={index} className="btnMenu" style={styles.button} title={btn.description}>
          {btn.name}
        </button>
      ))}
    </div>
  );
};


const styles = {
  cardMenu: {
    position: "absolute",
    top: "100%", // tepat di bawah header
    left: 0,
    backgroundColor: "#252526", // gelap solid
    border: "1px solid #3c3c3c",
    borderRadius: "4px",
    minWidth: "160px",
    maxWidth: "220px",

    boxShadow: "0 2px 8px rgba(0,0,0,0.5)",
    display: "flex",
    flexDirection: "column",
    zIndex: 50,
    padding: "4px 0",
    overflow: "hidden",
  } as React.CSSProperties,

  button: {
    background: "transparent",
    border: "none",
    color: "#cdd6f4",
    padding: "6px 16px",
    textAlign: "left",
    cursor: "pointer",
    fontFamily: "JetBrainsMono Nerd Font, monospace",
    fontSize: "13px",
    outline: "none",
    transition: "background 0.2s, color 0.2s",
  } as React.CSSProperties,
};

export default CardMenu;
