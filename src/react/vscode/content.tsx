import React, { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from "react";
import type { FileHandler } from "../../components/type/fileType";
import type { ProjectVscodeType } from "./componets/types";
import HeaderContent from "./headerContent";
import NavbarContent from "./navbarContent";
import Terminal from "./terminal";
import CodeEditor from '@uiw/react-textarea-code-editor';

import { type OpenFileType } from "./componets/types";
type PropsType = {
  isTermOpen: boolean;
  isNavContentOpen: boolean;
  handleFileClick: (fileName: string) => void;
  fileClickName: string,
  projectActive: ProjectVscodeType;
  handleProjectSelected: () => Record<ProjectVscodeType, FileHandler>;
  handlerProjectActive: (type: ProjectVscodeType) => void;
}

const Content = ({ fileClickName, handleFileClick, isTermOpen, projectActive, isNavContentOpen, handlerProjectActive, handleProjectSelected }: PropsType) => {



  const [openFiles, setOpenFiles] = useState<OpenFileType[]>([]);  // gabung nama file && content file
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  // cara lama , yang mengsecajarkan 2 history 
  // const [historyFileSelected, setHistoryFileSelected] = useState<string[]>([]);
  // const [historyFileContent, setHistoryFileContent] = useState<string[]>([]);
  // const [isFileSelected, setIsFileSelected] = useState<number>(0);


  const codeEditor = useRef<HTMLTextAreaElement>(null);


  const handleChoiseFIle = (filename: string) => {
    console.info("project active : ", projectActive)
    const index = openFiles.findIndex(f => f.name === filename);

    if (index !== -1) {
      setActiveIndex(index);
      return;
    }

    const handler = handleProjectSelected();
    const content = handler[projectActive].getFileByName(filename);

    setOpenFiles(prev => {
      const next = [...prev, { name: filename, content }];
      setActiveIndex(next.length - 1);
      return next;
    });
  };
  ;


  const handleCloseFile = (filename: string) => {
    setOpenFiles(prev => {
      const index = prev.findIndex(f => f.name === filename); // dapatkan index berdasarkan filename
      if (index === -1) return prev; // jika index kurang dari 0 maka kembalikan fiile saat ni

      const next = prev.filter(f => f.name !== filename);

      setActiveIndex(i => {
        if (i > index) return i - 1;
        if (i === index) return Math.max(0, index - 1);
        return i;
      });

      return next;
    });
  };


  useEffect(() => {
    if (!projectActive || !fileClickName || !codeEditor.current) return;
    handleChoiseFIle(fileClickName);
  }, [fileClickName, projectActive]);

  // useEffect(() => {
  //   if (!textarea.current) return;
  //
  //   textarea.current.value = historyFileContent[isFileSelected] ?? "";
  //   if (historyFileSelected.length === 0 && historyFileContent.length === 0) {
  //     textarea.current.value = ""
  //   }
  // }, [isFileSelected, historyFileContent]);



  return (
    <div style={styles.container}>
      {isNavContentOpen && (
        <div style={styles.navbar}>
          <NavbarContent
            key={projectActive}
            projectActive={projectActive}
            handleProjectSelected={handleProjectSelected}
            handleFileClick={handleFileClick}
          />
        </div>
      )}

      <div style={styles.header}>
        <HeaderContent

          key={projectActive}
          openFiles={openFiles}
          activeIndex={activeIndex}

          handleChoiseFile={handleChoiseFIle}
          handleCloseFile={handleCloseFile}
        />
      </div>

      {/* CONTENT */}
      <div style={styles.content}>
        {/* <textarea */}
        {/*   value={openFiles[activeIndex]?.content ?? ""} */}
        {/*   ref={textarea} */}
        {/*   style={styles.editor} */}
        {/*   spellCheck={false} */}
        {/*   tabIndex={0} */}
        {/* /> */}
        <CodeEditor
          value={openFiles[activeIndex]?.content ?? ""}
          language={String(projectActive)}
          ref={codeEditor}
          placeholder="Please enter  code or open your project"
          // onChange={(evn) => setCode(evn.target.value)}
          padding={15}
          style={
            styles.editor
          }
        />

      </div>
      <div>
      </div>

      {/* TERMINAL */}
      {isTermOpen && (
        <div style={styles.terminal}>
          <Terminal handlerProjectActive={handlerProjectActive} />
        </div>
      )}
    </div>
  )
}



type StyleType = {
  container: React.CSSProperties
  navbar: React.CSSProperties
  header: React.CSSProperties
  content: React.CSSProperties
  editor: React.CSSProperties
  terminal: React.CSSProperties
}


const styles: StyleType = {
  container: {
    display: "grid",
    overflow: "hidden",
    gridTemplateColumns: "240px 1fr",
    gridTemplateRows: "auto 1fr auto",
    gridTemplateAreas: `
      "navbar header"
      "navbar content"
      "navbar terminal"
    `,
    height: "100%",
  },

  navbar: {
    gridArea: "navbar",
  },

  header: {
    gridArea: "header",
  },

  content: {
    gridArea: "content",
  },

  terminal: {
    gridArea: "terminal",
  },

  editor: {
    width: "100%",
    height: "100%",
    backgroundColor: "#181825",
    color: "#ffffff",
    resize: "none",
    border: "none",
    outline: "none",
    fontFamily: "JetBrainsMono Nerd Font, monospace",
    fontSize: "14px",
    caretColor: "#fefefe",
  },
}


export default Content;
