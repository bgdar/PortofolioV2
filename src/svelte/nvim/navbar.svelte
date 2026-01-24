<script lang="ts">
  import { Javascript, Rust } from "../../components/codeFile";
    import type { FileHandler } from "../../components/type/fileType";
  import Filetree from "./components/filetree.svelte";
    import type { ProjectType } from "./components/types";

  type typeProps = {
    projectActive : ProjectType;
    handleFileClick : (filename : string) => void   
handleProjectSelected : () =>  Record<ProjectType ,FileHandler>,

  };
  let {  handleFileClick  , projectActive , handleProjectSelected }: typeProps = $props();


  const handler = handleProjectSelected(); 
  const fileStucture = handler[projectActive].getStructure();


</script>

<!-- gunkana nerd font -->

<nav >
  <!-- // test penggunaan msialnya js -->
  <Filetree tree={fileStucture} handleFileclick={handleFileClick} />
</nav>

<style>
nav {
width : 100%;

}
</style>
