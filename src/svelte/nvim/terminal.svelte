<script lang="ts">
  import { ProjectName, ProjectType } from "./components/types";

  type PropsType = {
    handlerProjectActive: (type: ProjectType) => void;
  };

  let { handlerProjectActive }: PropsType = $props();

  let cmd = $state<string>("");
  let history = $state<string[]>([]);

  let inputFc: HTMLInputElement;

  const handleCommandDown = (e: KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (!cmd.trim()) return;
      history = [...history, cmd]; //update
      switch (cmd) {
        case "clear":
          history = [];
          break;
        // beberapa command manual aja dulu
        case "ls":
          history = [...history, ...ProjectName]; // tambhakan
          break;
        case "cd js":
          handlerProjectActive(ProjectType.JS);
          break;
        case "cd rs":
          handlerProjectActive(ProjectType.RS);
          break;
        case "cd go":
          handlerProjectActive(ProjectType.GO);
      }
      cmd = "";
    }
  };
  const handleMouseDown = () => {
    inputFc.focus();
  };
</script>

<section class="terminal" onmousedown={() => handleMouseDown}>
  <div class="terminal-header">
    <span class="dot red"></span>
    <span class="dot yellow"></span>
    <span class="dot green"></span>
    <span class="title">Terminal</span>
  </div>

  <div class="terminal-body">
    {#each history as line}
      <div class="prompt-line">
        <span class="user">user@localhost</span>
        <span class="colon">:</span>
        <span class="path">~</span>
        <span class="dollar">$</span>
        <span class="cmd">{line}</span>
      </div>
    {/each}

    <!-- ACTIVE INPUT -->
    <div class="prompt-line">
      <span class="user">user@localhost</span>
      <span class="colon">:</span>
      <span class="path">~</span>
      <span class="dollar">$</span>

      <input
        class="terminal-input"
        bind:value={cmd}
        bind:this={inputFc}
        onkeydown={handleCommandDown}
        spellcheck="false"
        autocomplete="off"
      />
    </div>
  </div>
</section>

<style>
  .terminal {
    width: 100%;
    height: 25vh;
    background: #0d1117;
    color: #c9d1d9;
    font-family: "JetBrains Mono", monospace;
    border-radius: 10px;
    border: 1px solid #30363d;
    display: flex;
    flex-direction: column;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
  }

  .terminal-header {
    height: 32px;
    background: #161b22;
    display: flex;
    align-items: center;
    padding: 0 12px;
    gap: 8px;
    user-select: none;
  }

  .dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
  }
  .red {
    background: #ff5f56;
  }
  .yellow {
    background: #ffbd2e;
  }
  .green {
    background: #27c93f;
  }

  .title {
    margin-left: 10px;
    font-size: 0.85rem;
    color: #8b949e;
  }

  .terminal-body {
    flex: 1;
    padding: 12px;
    overflow-y: auto;
  }

  .prompt-line {
    display: flex;
    align-items: center;
    gap: 4px;
    white-space: pre-wrap;
  }

  .cmd {
    color: #c9d1d9;
  }

  .terminal-input {
    flex: 1;
    background: transparent;
    border: none;
    outline: none;
    color: #c9d1d9;
    font-family: inherit;
    font-size: 0.95rem;
    caret-color: #7ee787;
  }

  .user {
    color: #7ee787;
  }

  .path {
    color: #79c0ff;
  }

  .dollar {
    margin-right: 6px;
    color: #c9d1d9;
  }
  .terminal-input::placeholder {
    color: #484f58;
  }

  .terminal-body::-webkit-scrollbar {
    width: 8px;
  }
  .terminal-body::-webkit-scrollbar-thumb {
    background: #30363d;
    border-radius: 4px;
  }
</style>
