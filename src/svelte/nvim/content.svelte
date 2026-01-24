<script lang="ts">
  import Terminal from "./terminal.svelte";
  import Footer from "./footer.svelte";
  import Header from "./header.svelte";
  import { type ProjectType } from "./components/types";
  import type { FileHandler } from "../../components/type/fileType";
  import { onMount } from "svelte";

  // antik untuk text editor yang lebih baik , buat maun dan deisan dengan prismjs
  // import Prism from "prismjs";
  // import "prismjs/components/prism-javascript";
  // import "prismjs/themes/prism-tomorrow.css";

  type propsType = {
    isTermOpen: boolean;
    projectActive: ProjectType;
    handlerProjectActive: (type: ProjectType) => void;
    handleProjectSelected: () => Record<ProjectType, FileHandler>;
    fileClickName: string;
  };

  let {
    isTermOpen,
    fileClickName,
    projectActive,
    handlerProjectActive,
    handleProjectSelected,
  }: propsType = $props();

  // untuk Header
  let historyFileSelected = $state<string[]>([]); // jenis file yang di click
  let historyFileContent = $state<string[]>([]); // isi contentnya
  let isFileSelected = $state<number>(0); // file yang di click lagi  untuk buffer

  // *Bgdar: sial "handleCloseFile" dan "handleChoiseFile" malah di bantu bg GPT , (T_T)

  let handleCloseFile = (fileName: string) => {
    const index = historyFileSelected.indexOf(fileName);
    if (index === -1) return;

    historyFileSelected = historyFileSelected.filter((v) => v !== fileName);
    historyFileContent = historyFileContent.filter((_, i) => i !== index);

    if (isFileSelected >= index) {
      isFileSelected = Math.max(0, isFileSelected - 1);
    }
  };

  function handleChoiseFile(fileName: string) {
    // Cegah duplikat tab
    const index = historyFileSelected.indexOf(fileName);

    if (index === -1) {
      const handler = handleProjectSelected();
      const content = handler[projectActive].getFileByName(fileName);

      historyFileSelected = [...historyFileSelected, fileName];
      historyFileContent = [...historyFileContent, content];
      isFileSelected = historyFileSelected.length;
    } else {
      isFileSelected = index;
    }
  }

  let keyCLick = new Set();
  const handleKeyDowns = (e: KeyboardEvent) => {
    if (e.target instanceof HTMLTextAreaElement) return; // jika yang di click areaElement
    keyCLick.add(e.code);
    console.log("code : ", e.code);

    // cnt + [ : (cnt + right)
    if (keyCLick.has("ControlRight") && keyCLick.has("BracketLeft")) {
      textarea.readOnly = true;

      keyCLick.clear();
      e.preventDefault();
    }
    if (keyCLick.has("ControlRight") && keyCLick.has("KeyA")) {
      textarea.readOnly = false;

      keyCLick.clear();
    }
  };

  const handleKeyUp = (e: KeyboardEvent) => {
    keyCLick.delete(e.key);
  };

  let textarea: HTMLTextAreaElement;

  // highlight pertama kali
  $effect(() => {
    if (!projectActive || !fileClickName || !textarea) return;
    handleChoiseFile(fileClickName);
  });

  $effect(() => {
    if (!textarea) return;
    textarea.value = historyFileContent[isFileSelected] ?? "";
  });

  let EditorContainer: HTMLElement;
</script>

<!-- tabindex : agar menenrima key  -->
<section
  class="editor-container"
  onkeydown={handleKeyDowns}
  bind:this={EditorContainer}
  onkeyup={handleKeyUp}
  tabindex="0"
>
  <Header {historyFileSelected} {handleChoiseFile} {handleCloseFile} />
  <textarea class="editor" tabindex="0" bind:this={textarea} spellcheck="false"
  ></textarea>

  {#if isTermOpen}
    <Terminal {handlerProjectActive} />
  {/if}
  <Footer />
</section>

<style>
  .editor-container {
    display: grid;
    height: 100vh;
    background: #181825;
    grid-template-rows:  /*rumus utama agar layout sejajar */
      auto /* header */
      1fr /* content */
      auto /* terminal */
      auto; /* footer */
  }

  .editor {
    width: 100%;
    height: 100%;

    background: #181825;
    color: #cdd6f4;

    border: none;
    outline: none;
    resize: none;

    font-family: "JetBrainsMono Nerd Font", monospace;
    font-size: 14px;
    line-height: 1.6;

    tab-size: 2;
    caret-color: #89b4fa;
  }

  .editor::selection {
    background: #3b3c5a;
    color: #cdd6f4;
  }

  /* SCROLLBAR (CHROME) */
  .editor::-webkit-scrollbar {
    width: 10px;
  }
  .editor::-webkit-scrollbar-thumb {
    background: #313244;
    border-radius: 6px;
  }
  .editor::-webkit-scrollbar-track {
    background: #1a1b2e;
  }
</style>
