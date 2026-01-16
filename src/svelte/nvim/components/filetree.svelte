<script lang="ts">
  import Filetree from "./filetree.svelte"; // panggil dirinya sendiri 'self-reference' atau recursive
  // component untuk menghasilkan structur FILE dan FOLDER di NAvbar.svelte
  // kenepa bisa :
  // Karena Svelte mengizinkan self-referencing component
  // Dan rendering dilakukan berdasarkan data, bukan loop tak terbatas ,
  //jadi dia akan berhenti Otomatis jika data tidak ada

  type TypeProps = {
    tree: Record<string, any>;
    handleFileclick : (filename  : string ) => void , 
  };
  let { tree , handleFileclick }: TypeProps = $props();
  // export let tree: Record<string, any>;

  const isFile = (name: string) => name.includes(".");
</script>


{#each Object.entries(tree) as [name, value]}
  {#if isFile(name)}
    <button
      class="file-btn"
      onclick={() => handleFileclick(name)}
    >
      <span class="icon file-icon"></span>
      <span class="file-name">{name}</span>
    </button>
  {:else}
    <details class="folder">
      <summary class="folder-summary">
    <span class="icon folder-icon">{"󰣞"}</span>
        <span class="folder-name">{name}</span>
      </summary>

      <div class="indent">
        <Filetree tree={value} handleFileclick={handleFileclick} />
      </div>
    </details>
  {/if}
{/each}

<style>
 
/* ---------- Layout ---------- */
.indent {
  margin-left: 1rem;
  border-left: 1px dashed #313244;
  padding-left: 0.5rem;
}

/* ---------- File Button ---------- */
.file-btn {
  all: unset;
  display: flex;
  align-items: center;
  gap: 0.4rem;

  width: 100%;
  padding: 4px 8px;
  border-radius: 6px;

  cursor: pointer;
  font-size: 0.9rem;
  color: #cdd6f4;

  transition:
    background-color 0.15s ease,
    color 0.15s ease;
}

.file-btn:hover {
  background-color: #313244;
}

.file-btn:active {
  background-color: #45475a;
}

/* kalau nanti mau active file */
.file-btn.active {
  background-color: #585b70;
  color: #f5e0dc;
}

/* ---------- Folder ---------- */
.folder {
  margin: 2px 0;
}

.folder-summary {
  display: flex;
  align-items: center;
  gap: 0.4rem;

  padding: 4px 8px;
  border-radius: 6px;

  cursor: pointer;
  font-weight: 600;
  color: #f9e2af;

  transition: background-color 0.15s ease;
}

.folder-summary:hover {
  background-color: #313244;
}

/* Hilangkan marker default <details> */
.folder summary::-webkit-details-marker {
  display: none;
}

/* ---------- Icon ---------- */
.icon {
  font-size: 0.95rem;
  width: 1.2rem;
  text-align: center;
}

.file-icon {
  color: #89b4fa;
}

.folder-icon {
  color: #f9e2af;
}

/* ---------- Folder Open State ---------- */
.folder[open] > .folder-summary {
  background-color: #45475a;
}

/* ---------- Text ---------- */
.file-name,
.folder-name {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.folder > .indent {
  animation: expand 0.15s ease;
}

@keyframes expand {
  from {
    opacity: 0;
    transform: translateY(-2px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
