import React, { useEffect, useState } from "react";
import { VscVscode } from "react-icons/vsc";
import { SiNeovim } from "react-icons/si";

const SelectEditor = () => {
  const dataEditor: { textEditor: string, link: string, icon?: any }[] = [
    { textEditor: "nvim", link: "/nvim/", icon: <SiNeovim size={20} /> },
    { textEditor: "vscode", link: "/vscode", icon: <VscVscode size={20} /> },
  ]; // tinggal tambah aja 
  const length = dataEditor.length;

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        setCurrentIndex((prev) =>
          prev === 0 ? length - 1 : prev - 1
        );
      }

      if (event.key === "ArrowRight") {
        setCurrentIndex((prev) =>
          prev === length - 1 ? 0 : prev + 1
        );
      }
    };


    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [length]);


  return (
    <div style={styles.wrapper}>

      Background Video
      <video
        style={styles.video}
        autoPlay
        muted
        loop
        playsInline
        src="/bg-vidio.mp4"
      />

      {/* Dark Overlay */}
      <div style={styles.overlay} />

      {/* Card Wrapper */}
      <div style={styles.centerWrapper}>
        <div style={styles.boxSelector}>
          {dataEditor.map((item, index) => {
            const isActive = index === currentIndex;
            const offset = index - currentIndex;

            return (
              <a
                key={item.textEditor}
                style={styles.linkSelector}
                href={item.link}
              >
                <div
                  style={{
                    ...styles.card,
                    transform: `
                    translateX(${offset * 18}px)
                    scale(${isActive ? 1 : 0.9})
                  `,
                    opacity: isActive ? 1 : 0.5,
                    zIndex: isActive ? 10 : 1,
                  }}
                >
                  {item.icon}
                  <p>{item.textEditor}</p>
                </div>
              </a>
            );
          })}
        </div>
      </div>

    </div>
  );
};
type StyleType = {
  wrapper: React.CSSProperties;
  boxSelector: React.CSSProperties;
  card: React.CSSProperties;
  video: React.CSSProperties;
  overlay: React.CSSProperties;
  centerWrapper: React.CSSProperties;
  linkSelector: React.CSSProperties;
};


const styles: StyleType = {
  wrapper: {
    position: "relative",
    height: "100vh",
    width: "100vw",
    overflow: "hidden",
    fontFamily: "system-ui, sans-serif",
  },

  video: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    zIndex: 0,
  },

  overlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(to bottom, rgba(0,0,0,0.55), rgba(0,0,0,0.65))",
    zIndex: 1,
  },

  centerWrapper: {
    position: "relative",
    zIndex: 2,
    height: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  boxSelector: {
    position: "relative",
    width: "280px",
    height: "170px",
  },

  linkSelector: {
    textDecoration: "none",
  },

  card: {
    position: "absolute",
    inset: 0,
    background:
      "rgba(255, 255, 255, 0.85)",
    backdropFilter: "blur(10px)",
    borderRadius: "18px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "22px",
    fontWeight: 600,
    color: "#0f172a",
    boxShadow:
      "0 25px 50px rgba(0,0,0,0.35)",
    transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
    cursor: "pointer",
  },
};


export default SelectEditor;
