<script lang="ts">
  import Navbar from "./navbar.svelte";
  import Content from "./content.svelte";
  import { Golang, Javascript, Rust } from "../../components/codeFile";
  import { ProjectType } from "./components/types";
  import type { FileHandler } from "../../components/type/fileType";

  let jsFIle = new Javascript();
  let rustFile = new Rust();
  let goFile = new Golang();

  // union untuk selecksi type project nantik di kirim ke terminal
  let projectActive = $state<ProjectType>(ProjectType.JS);
  const handlerProjectActive = (type: ProjectType) => {
    projectActive = type;
  };

  const handleProjectSelected = (): Record<ProjectType, FileHandler> => ({
    [ProjectType.JS]: jsFIle,
    [ProjectType.RS]: rustFile,
    [ProjectType.GO]: goFile,
  });

  let fileClickName = $state<string>("");

  let isNavOpen = $state<boolean>(false);
  let isTerminalOpen = $state<boolean>(false);

  const handleFIleClick = (filename: string) => {
    fileClickName = filename;
  };

  let batas = ["TEXTAREA", "INPUT"];
  let keysClick = new Set();
  // dapatkan key binding
  $effect(() => {
    const keysDown = (e: KeyboardEvent) => {
      let tag = document.activeElement?.tagName;
      if (batas.includes(String(tag))) return; //batasin element yang mengambil keys ny

      keysClick.add(e.key);
      console.info("tag : ", tag);

      // key di mulai dengn ":" ,
      if (keysClick.has(" ") && keysClick.has("e")) {
        // seaui
        // sementara cnt + o
        console.info("navigasi ke di click");
        isNavOpen = !isNavOpen;

        e.preventDefault();
        //reset
        keysClick.clear();
      }

      if (keysClick.has(" ") && keysClick.has("h")) {
        console.info("terminal open");
        isTerminalOpen = !isTerminalOpen;

        e.preventDefault();
        keysClick.clear();
      }
    };

    const KeysUp = (e: KeyboardEvent) => {
      keysClick.delete(e.key);
    };

    document.addEventListener("keydown", keysDown);
    document.addEventListener("keyup", KeysUp);

    return () => {
      document.removeEventListener("keydown", keysDown);
      document.removeEventListener("keyup", KeysUp);
    };
  });
</script>

<main>
  {#if isNavOpen}
    <nav class="sidebar">
      <div>
        <Navbar
          handleFileClick={handleFIleClick}
          {projectActive}
          {handleProjectSelected}
        />
      </div>
    </nav>
  {/if}

  <div class="mainContent">
    <Content
      {handlerProjectActive}
      {projectActive}
      {handleProjectSelected}
      isTermOpen={isTerminalOpen}
      {fileClickName}
    />
  </div>
</main>

<style>
  main {
    display: flex;
    width: 100vw;
    height: 100vh;
    overflow: hidden;
  }
  .sidebar {
    width: 250px;
    background-color: #1e1e2f;
    color: #cdd6f4;
    font-family: "FiraCode Nerd Font", monospace;
    padding: 12px;
    position: relative;
    display: flex;
    flex-direction: column;
    height: 100vh;
  }

  /* Scrollbar styling */
  .sidebar::-webkit-scrollbar {
    width: 6px;
  }

  .sidebar::-webkit-scrollbar-thumb {
    background-color: #585b70;
    border-radius: 3px;
  }

  .sidebar::-webkit-scrollbar-track {
    background-color: #1e1e2f;
  }

  .mainContent {
    overflow-y: scroll;
    width: 100%;
    height: 100%;
  }
</style>
