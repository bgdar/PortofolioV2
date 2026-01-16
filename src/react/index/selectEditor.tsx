import React, { useEffect, useState } from "react";

const SelectEditor = () => {
  const dataEditor: { textEditor: string, link: string }[] = [
    { textEditor: "nvim", link: "/nvim/" },
    { textEditor: "vscode", link: "/vscode" },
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
      <div style={styles.boxSelector}>
        {dataEditor.map((item, index) => {
          const isActive = index === currentIndex;
          const offset = index - currentIndex;

          return (
            <a
              key={item.textEditor} style={styles.linkSelector} href={item.link}>

              <div
                style={{
                  ...styles.card, // react style ke semua card yg ke load
                  transform: `
translateX(${offset * 17}px)
scale(${isActive ? 1 : 0.92})
`,
                  opacity: isActive ? 1 : 0.6,
                  zIndex: isActive ? 10 : 1,
                }}
              >
                {item.textEditor}
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
};
type StyleType = {
  wrapper: React.CSSProperties;
  boxSelector: React.CSSProperties;
  card: React.CSSProperties;
  linkSelector: React.CSSProperties;
};

const styles: StyleType = {
  wrapper: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0f172a",
  },

  boxSelector: {
    position: "relative",
    width: "260px",
    height: "160px",
  },
  linkSelector: {
    textDecoration: "none",
  },

  card: {
    position: "absolute",
    inset: 0,
    backgroundColor: "#f8fafc",
    borderRadius: "16px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "24px",
    fontWeight: 600,
    boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
    transition: "all 0.3s ease",
    cursor: "pointer",
  },
};


export default SelectEditor;
