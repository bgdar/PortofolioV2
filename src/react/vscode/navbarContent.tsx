import type { FileHandler } from "../../components/type/fileType";

import type { ProjectVscodeType } from "./componets/types";
import FileTree from "./componets/fileTree";
import { BiFolder } from "react-icons/bi";
import { LuFiles } from "react-icons/lu";

type PropsType = {
  projectActive: ProjectVscodeType;
  handleProjectSelected: () => Record<ProjectVscodeType, FileHandler>;
  handleFileClick: (filename: string) => void
};

const NavbarContent = ({ projectActive, handleFileClick, handleProjectSelected }: PropsType) => {

  console.info("project active ini navConten : ", projectActive)

  const handler = handleProjectSelected();
  const fileStructure = handler[projectActive];

  return (
    <nav style={styles.navbar}>


      <details style={styles.menuList} open>
        <summary style={styles.summary}>
          <span style={styles.arrow}>▾</span>
          <span style={styles.projectName}>{fileStructure.getProjectName()}</span>

          <div style={styles.actions}>
            <button style={styles.iconBtn}><BiFolder size={16} /></button>
            <button style={styles.iconBtn}><LuFiles size={16} /></button>
          </div>
        </summary>

        <div style={styles.treeContainer}>
          <FileTree
            key={projectActive}
            tree={fileStructure.getStructure()}
            handleFileclick={handleFileClick}
          />
        </div>
      </details>

      <details style={styles.menuList} >
        <summary style={styles.summary} >
          <p>Outline</p>
        </summary>
      </details>


    </nav>
  )
}

type StyleType = {
  navbar: React.CSSProperties;
  menuList: React.CSSProperties;
  summary: React.CSSProperties;
  arrow: React.CSSProperties;
  projectName: React.CSSProperties;
  actions: React.CSSProperties;
  iconBtn: React.CSSProperties;
  treeContainer: React.CSSProperties;

}

const styles: StyleType = {
  navbar: {
    width: "260px",
    height: "100%",
    color: "#cdd6f4",
    overflowY: "auto",
    fontSize: "13px",
    backgroundColor: "#181825",
    userSelect: "none",
  },

  menuList: {
    width: "100%",
  },

  summary: {
    display: "flex",
    alignItems: "center",
    padding: "6px 8px",
    cursor: "pointer",
    gap: "6px",
    listStyle: "none",
  },

  arrow: {
    fontSize: "10px",
    opacity: 0.7,
  },

  projectName: {
    flex: 1,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },

  actions: {
    display: "flex",
    gap: "4px",
  },

  iconBtn: {
    background: "transparent",
    border: "none",
    color: "#cdd6f4",
    cursor: "pointer",
    padding: "2px",
    borderRadius: "4px",
  },

  treeContainer: {
    paddingLeft: "4px",
  },
};

export default NavbarContent;
