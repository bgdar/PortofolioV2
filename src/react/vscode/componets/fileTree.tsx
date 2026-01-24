type TypeProps = {
  tree: Record<string, any>;
  handleFileclick: (filename: string) => void,
};
import { FaFolder } from "react-icons/fa6";

import type { FileTree as FileTreeType } from "../../../components/type/fileType";
import { useMemo } from "react";

const FileTree = ({ tree, handleFileclick }: TypeProps) => {

  const isFolder = (value: unknown): value is FileTreeType =>
    typeof value === "object" && value !== null;


  // Ambil key dan value 
  // fileName : keyof typeof tree
  // value    : value sesuai key
  // const [[fileName, value]] = Object.entries(tree) as [keyof typeof tree, (typeof tree)[keyof typeof tree]][]

  // sort FOlder terlebih dahulu
  const entries = useMemo(() => {
    return Object.entries(tree).sort(([a, va], [b, vb]) => {
      const aIsFolder = typeof va === "object"; // value 1 adalah folder 
      const bIsFolder = typeof vb === "object"; //  value 2 atau selanjutnya adalah folder

      if (aIsFolder !== bIsFolder) return aIsFolder ? -1 : 1; // jika value 1 atau 2 adalah folder, maka hanya folder akan dibandingkan
      return a.localeCompare(b); // localeCompare adalah fungsi untuk membandingkan string secara case insensitive
    });
  }, [tree]);

  return (
    <div>

      {entries.map(([fileName, value]) => {
        if (typeof value === "string") { // jika valu ada iisnya buukan array 
          return (
            <div key={fileName} style={styles.fileBtn}>
              <button
                style={styles.fileBtn}
                onClick={() => handleFileclick(fileName)}
              >
                <p>{fileName}</p>
              </button>
            </div>
          );
        }

        // folder
        return (
          <details key={fileName} style={styles.folder}>
            <summary style={styles.folderSummary}>
              <span style={{ ...styles.icon, ...styles.folderIcon }}>
                <FaFolder size={20} />
              </span>
              <span style={styles.folderName}>{fileName}</span>
            </summary>

            <div style={styles.indent}>
              <FileTree tree={value} handleFileclick={handleFileclick} />
            </div>
          </details>
        );
      })}

    </div>
  )

}

type StyleType = {
  indent: React.CSSProperties;

  fileBtn: React.CSSProperties;
  fileBtnActive: React.CSSProperties;

  folder: React.CSSProperties;
  folderSummary: React.CSSProperties;
  folderOpen: React.CSSProperties;

  icon: React.CSSProperties;
  fileIcon: React.CSSProperties;
  folderIcon: React.CSSProperties;

  fileName: React.CSSProperties;
  folderName: React.CSSProperties;
};

const styles: StyleType = {
  indent: {
    marginLeft: "1rem",
    borderLeft: "1px dashed #313244",
    paddingLeft: "0.5rem",
  },

  /* ---------- File Button ---------- */
  fileBtn: {
    all: "unset",
    display: "flex",
    alignItems: "center",
    gap: "0.4rem",

    width: "100%",
    padding: "4px 8px",
    borderRadius: "6px",

    cursor: "pointer",
    fontSize: "0.9rem",

    transition: "background-color 0.15s ease, color 0.15s ease",
  },

  fileBtnActive: {
    backgroundColor: "#585b70",
    color: "#f5e0dc",
  },

  /* ---------- Folder ---------- */
  folder: {
    margin: "2px 0",
  },

  folderSummary: {
    display: "flex",
    alignItems: "center",
    gap: "0.4rem",

    padding: "4px 8px",
    borderRadius: "6px",

    cursor: "pointer",

    transition: "background-color 0.15s ease",
  },

  folderOpen: {
    backgroundColor: "#f5e0dc",
  },

  /* ---------- Icon ---------- */
  icon: {
    fontSize: "0.95rem",
    width: "1.2rem",
    textAlign: "center",
  },

  fileIcon: {
    color: "#89b4fa",
  },

  folderIcon: {
    color: "#ffffff",
  },

  /* ---------- Text ---------- */
  fileName: {
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },

  folderName: {
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
};
export default FileTree;
