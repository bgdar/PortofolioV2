<script lang="ts">
  // Daftar file

  type PropsType = {
    historyFileSelected: string[];
    handleChoiseFile: (fileName: string) => void;
    handleCloseFile: (fileName: string) => void;
  };
  let { historyFileSelected, handleChoiseFile, handleCloseFile }: PropsType =
    $props();

  // Fungsi untuk menghapus file dari tab
</script>

<header>
  <div class="tab-body">
    {#each historyFileSelected as file}
      <div class="tab">
        <button onclick={() => handleChoiseFile(file)}>{file}</button>
        <button class="close-btn" onclick={() => handleCloseFile(file)}
          >×</button
        >
      </div>
    {/each}
  </div>

  <div class="menu">
    <a href="/info/nvim">
      <button class="info">info</button>
    </a>
  </div>
</header>

<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .tab-body {
    width: 100%;
    display: flex;
    align-items: center;
    background-color: #1e1e1e;
    padding: 4px;
    gap: 4px;
    overflow-x: auto;
  }

  .tab {
    display: flex;
    align-items: center;
    background-color: #2d2d2d;
    color: #fff;
    padding: 4px 8px;
    border-radius: 4px;
    font-family: monospace;
    white-space: nowrap;
  }

  .tab button {
    margin: 0;
    padding-right: 8px;
  }

  .close-btn {
    background: transparent;
    border: none;
    color: #aaa;
    cursor: pointer;
    font-weight: bold;
    font-size: 14px;
  }

  .close-btn:hover {
    color: red;
  }
  .menu {
    display: flex;
  }
</style>
