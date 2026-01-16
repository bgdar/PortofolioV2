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

<div class="container">
  <!-- // test penggunaan msialnya js -->
  <Filetree tree={fileStucture} handleFileclick={handleFileClick} />
</div>

<style>
.container {
width : 100%;
overflow-x: auto;

}
</style>
