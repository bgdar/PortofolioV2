import type React from "react";
import { type OpenFileType } from "./componets/types";
type PropsType = {
  openFiles: OpenFileType[];
  activeIndex: number;
  handleChoiseFile: (fileName: string) => void;
  handleCloseFile: (fileName: string) => void;

}

const HeaderContent = ({ activeIndex, openFiles, handleChoiseFile, handleCloseFile }: PropsType) => {


  return (

    <header style={styles.header}>
      <div style={styles.tabBody}>
        {openFiles.map((file, index) => {
          const isActive = index === activeIndex;

          return (
            <div
              key={file.name}
              style={{
                ...styles.tab,
                ...(isActive ? styles.tabActive : {}) // selected style berdasarkan tabActive
              }}
              onClick={() => handleChoiseFile(file.name)}
            >
              <span style={styles.tabTitle}>{file.name}</span>

              <button
                style={{
                  ...styles.closeBtn,
                  opacity: isActive ? 1 : 0
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleCloseFile(file.name);
                }}
              >
                ×
              </button>
            </div>
          );
        })}
      </div>
    </header>


  )
}

export default HeaderContent;




type StyleType = {
  header: React.CSSProperties;
  tabBody: React.CSSProperties;
  tab: React.CSSProperties;
  tabActive: React.CSSProperties;
  tabTitle: React.CSSProperties;
  closeBtn: React.CSSProperties;
};

const styles: StyleType = {

  header: {
    height: "36px",
    backgroundColor: "#1e1e1e",
    alignItems: "center",
    borderBottom: "1px solid #333",
    display: "flex",
  },


  tabBody: {
    display: "flex",
    height: "100%",
    gap: "0.3rem",
    alignItems: "stretch",
    overflowX: "auto",
  },



  tab: {
    display: "flex",
    alignItems: "center",
    height: "100%",
    color: "#ffffff",
    backgroundColor: "#2d2d2d",
    cursor: "pointer",
    userSelect: "none",
    borderRight: "1px solid #333",
    fontFamily: "monospace",
  },


  tabActive: {
    backgroundColor: "#1e1e1e",
    borderBottom: "2px solid #007acc",
  },


  tabTitle: {
    whiteSpace: "nowrap",
    fontSize: "13px",
  },

  closeBtn: {
    background: "transparent",
    border: "none",
    color: "#aaa",
    cursor: "pointer",
    fontSize: "14px",
    padding: 0,
    lineHeight: 1,
  },
};

