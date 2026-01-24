import { ProjectVscodeType } from "./componets/types";

import type { FileHandler } from "../../components/type/fileType";
import { Javascript, Rust, Golang } from "../../components/codeFile";

// Structure Vscode
import FooterMain from "./footerMain";
import NavbarMain from "./navbarMain";
import HeaderMain from "./headerMain";
import Content from "./content";

import { useEffect, useMemo, useState } from "react";
import "./componets/style.css"

function Main() {

  const jsFIle = new Javascript();
  const rustFile = new Rust();

  const goFile = new Golang();

  const [projectActive, setProjectActive] = useState<ProjectVscodeType>(ProjectVscodeType.RS) // default Javascript
  const [fileClickName, setFileClickName] = useState<string>("");
  const [isNavContentOpen, setIsNavContentOpen] = useState<boolean>(false);
  const [isTermOpen, setIsTermOpen] = useState<boolean>(false);

  const handlerProjectActive = (type: ProjectVscodeType) => {
    setProjectActive(type);
  }

  const handleProjectSelected = (): Record<ProjectVscodeType, FileHandler> => ({
    [ProjectVscodeType.JS]: jsFIle,
    [ProjectVscodeType.RS]: rustFile,
    [ProjectVscodeType.GO]: goFile,
  });

  // nantik aja ini , untuk performa dengan mengorbankan memori , tapi entah kenapa tidak bisa di terima sbg function
  // const handleProjectSelected: Record<ProjectVscodeType, FileHandler> = useMemo(() => ({
  //   [ProjectVscodeType.JS]: jsFIle,
  //   [ProjectVscodeType.RS]: rustFile,
  //   [ProjectVscodeType.GO]: goFile,
  // }), []);



  const handlerIsNavContentOpen = () => {
    setIsNavContentOpen(!isNavContentOpen);
  }

  const handleFIleCLick = (fileName: string) => {
    setFileClickName(fileName);
  }


  let batas = ["TEXTAREA", "INPUT"];
  // Efect untuk keys Utama di page ini 
  useEffect(() => {

    const keysDown = (e: KeyboardEvent) => {

      const el = document.activeElement as HTMLElement | null;
      if (!el) return;
      // 1. Batasi elemen yang boleh menerima ketikan
      if (
        batas.includes(el.tagName) ||
        el.isContentEditable
      ) {
        return;
      }
      if (e.ctrlKey && e.code == 'Backquote') { // cnt + `
        setIsTermOpen((t) => !t)
      }
    }

    document.addEventListener("keydown", keysDown);
    return () => document.removeEventListener("keydown", keysDown)
  }, [])


  // handler utama untuk menyeleksi project yang akan di pilih di terminal nantik 


  return (
    <main style={styles.main}>
      <header style={styles.header}>
        <HeaderMain />
      </header>

      <aside style={styles.navbar}>
        <NavbarMain handlerIsNavContentOpen={handlerIsNavContentOpen} />
      </aside>

      <section style={styles.content}>
        <Content
          isTermOpen={isTermOpen}
          handleProjectSelected={handleProjectSelected}
          handlerProjectActive={handlerProjectActive}
          isNavContentOpen={isNavContentOpen}
          fileClickName={fileClickName}
          handleFileClick={handleFIleCLick}
          projectActive={projectActive}
        />
      </section>

      <footer style={styles.footer}>
        <FooterMain />
      </footer>
    </main>
  )
}

type StyleType = {
  main: React.CSSProperties
  header: React.CSSProperties
  navbar: React.CSSProperties
  content: React.CSSProperties
  footer: React.CSSProperties
}

const styles: StyleType = {
  main: {
    height: "100vh",
    display: "grid",
    gridTemplateColumns: "auto 1fr",
    gridTemplateRows: "auto 1fr auto",
    gridTemplateAreas: `
      "header header"
      "navbar content"
      "footer footer"
    `,
    overflow: "hidden",
  },

  header: {
    gridArea: "header",
  },

  navbar: {
    gridArea: "navbar",
    overflowY: "auto",
  },

  content: {
    gridArea: "content",
    overflow: "auto",
  },

  footer: {
    gridArea: "footer",
  },
}


export default Main;
