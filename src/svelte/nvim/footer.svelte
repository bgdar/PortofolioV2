<script lang="ts">
  interface PropsType {
    isCommand: boolean;
  }

  let command = $state<string>();

  let mode = "NORMAL";
  let file = "header.svelte";
  let branch = "master";
  let lsp = "tailwindcss";
  let project = "fontofolio";
  let line = 8;
  let total = 168;
</script>

<footer>
  <div class="statusbar">
    <div class="left">
      <span class="mode"> {mode}</span>
      <span class="file">󰈙 {file}</span>
      <span class="branch"> {branch}</span>
    </div>

    <!-- RIGHT -->
    <div class="right">
      <span class="lsp"> LSP ~ {lsp}</span>
      <span class="project">󰏗 {project}</span>
      <span class="pos">{line}/{total}</span>
    </div>
  </div>

  <div class="command">
    <input
      bind:value={command}
      spellcheck="false"
      autocomplete="off"
      type="text"
    />
  </div>
</footer>

<style>
  footer {
    height: 32px;
  }
  footer .statusbar {
    display: flex;
    justify-content: space-between;
    align-items: center;

    padding: 0 12px;

    background: #1e1e2f;
    color: #cdd6f4;

    font-size: 13px;
    border-top: 1px solid #313244;
  }

  .statusbar > .left,
  .right {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  /* MODE */
  .mode {
    background: #89b4fa;
    color: #11111b;
    padding: 2px 8px;
    border-radius: 4px;
    font-weight: bold;
  }

  /* FILE */
  .file {
    color: #cdd6f4;
  }

  /* GIT */
  .branch {
    color: #a6e3a1;
  }

  /* LSP */
  .lsp {
    color: #74c7ec;
  }

  /* PROJECT */
  .project {
    background: #f38ba8;
    color: #11111b;
    padding: 2px 6px;
    border-radius: 4px;
    font-weight: bold;
  }

  /* POSITION */
  .pos {
    background: #a6e3a1;
    color: #11111b;
    padding: 2px 6px;
    border-radius: 4px;
    font-weight: bold;
  }

  footer .command input {
    width: 100%;
    border: none;
    font-family: inherit;
    font-size: 0.95rem;
    background-color: #181825;
    color: #cdd6f4;
  }
</style>
