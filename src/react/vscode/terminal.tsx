import React, { useRef, useState } from "react";
import { ProjectVscodeName } from "./componets/types";

import { ProjectVscodeType } from "./componets/types";
type PropsType = {
  handlerProjectActive: (type: ProjectVscodeType) => void;
}

const Terminal = ({ handlerProjectActive }: PropsType) => {

  let command = useRef<HTMLInputElement>(null);
  const [history, setHistory] = useState<string[]>([]);

  const handleSetHistory = (history: string) => {
    setHistory((his) => [...his, history])
  }

  const handleContainerCLick = () => {
    command.current?.focus();
  }

  const handleCommandDown = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key !== "Enter") return;
    e.preventDefault();

    const value = command.current?.value.trim();
    if (!value) return;

    handleSetHistory(value);

    switch (value) {
      case "clear":
        setHistory([]);
        break;
      case "ls":
        setHistory((hs) => [...hs, ...ProjectVscodeName]);
        break;
      case "cd js":
        handlerProjectActive(ProjectVscodeType.JS);
        break;
      case "cd rs":
        handlerProjectActive(ProjectVscodeType.RS);
        break;
      case "cd go":
        handlerProjectActive(ProjectVscodeType.GO);
        break;
    }

    command.current!.value = "";
  };

  return (
    <div
      onClick={handleContainerCLick}
      style={styles.terminalContainer}
    >
      {/* HEADER (TAB + CONTROLS) */}
      <div style={styles.panelHeader}>
        {/* Tabs */}
        <div style={styles.tabsContainer}>
          <div style={{ ...styles.tabItem, ...styles.activeTab }}>
            TERMINAL
          </div>
          <div style={styles.tabItem}>OUTPUT</div>
          <div style={styles.tabItem}>DEBUG CONSOLE</div>
          <div style={styles.tabItem}>PROBLEMS</div>
        </div>

        {/* Controls */}
        <div style={styles.controls}>
          <span style={styles.controlIcon}>＋</span>
          <span style={styles.controlIcon}>≡</span>
          <span style={styles.controlIcon}>🗑</span>
          <span style={styles.controlIcon}>⌃</span>
          <span style={{ ...styles.controlIcon, ...styles.closeIcon }}>
            ✕
          </span>
        </div>
      </div>

      {/* TERMINAL BODY */}
      <div style={styles.terminalBody}>
        {history.map((hst, index) => (
          <div key={index} style={styles.outputLine}>
            {hst}
          </div>
        ))}
      </div>

      {/* COMMAND INPUT */}
      <div style={styles.commandWrapper}>
        <span style={styles.prompt}>$</span>
        <input
          ref={command}
          type="text"
          style={styles.inputCommand}
          onKeyDown={(e) => handleCommandDown(e)}
        />
      </div>
    </div>
  )
}
type StyleType = {
  terminalContainer: React.CSSProperties
  panelHeader: React.CSSProperties
  tabsContainer: React.CSSProperties
  tabItem: React.CSSProperties
  activeTab: React.CSSProperties
  controls: React.CSSProperties
  controlIcon: React.CSSProperties
  closeIcon: React.CSSProperties
  terminalBody: React.CSSProperties
  outputLine: React.CSSProperties
  commandWrapper: React.CSSProperties
  prompt: React.CSSProperties
  inputCommand: React.CSSProperties
}
const styles: StyleType = {
  terminalContainer: {
    display: "flex",
    flexDirection: "column",
    height: "25vh",
    backgroundColor: "#181825",
    borderTop: "1px solid #313244",
    fontFamily: "JetBrainsMono Nerd Font, monospace",
  },

  /* HEADER */
  panelHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    height: "32px",
    padding: "0 8px",
    backgroundColor: "#1e1e2e",
    borderBottom: "1px solid #313244",
  },

  tabsContainer: {
    display: "flex",
    gap: "16px",
  },

  tabItem: {
    fontSize: "12px",
    color: "#7f849c",
    cursor: "pointer",
    paddingBottom: "4px",
  },

  activeTab: {
    color: "#cdd6f4",
    borderBottom: "2px solid #89b4fa",
  },

  controls: {
    display: "flex",
    gap: "10px",
  },

  controlIcon: {
    fontSize: "12px",
    color: "#7f849c",
    cursor: "pointer",
  },

  closeIcon: {
    color: "#f38ba8",
  },

  /* BODY */
  terminalBody: {
    flex: 1,
    padding: "8px 12px",
    overflowY: "auto",
    color: "#cdd6f4",
    fontSize: "14px",
    lineHeight: "1.6",
  },

  outputLine: {
    whiteSpace: "pre-wrap",
  },

  /* INPUT */
  commandWrapper: {
    display: "flex",
    alignItems: "center",
    padding: "6px 12px",
    borderTop: "1px solid #313244",
    backgroundColor: "#181825",
  },

  prompt: {
    marginRight: "6px",
    color: "#89b4fa",
  },

  inputCommand: {
    flex: 1,
    background: "transparent",
    border: "none",
    outline: "none",
    color: "#cdd6f4",
    fontSize: "14px",
    caretColor: "#89b4fa",
  },
}

export default Terminal;
