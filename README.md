<h1 align="center">
Text Editor
</h1>

> Portofolio V2 , dengan tema Text Editor

### Tech Stack

1. `Astro` : Framewok utama Project ini
2. `React.js` : react yang di install di bawah Astro untuk integrasi framework
   - react-icons : icon untuk react framework
   - text-area-code-editor : syntax highlighting untuk code Editor (https://github.com/uiwjs/react-textarea-code-editor?tab=readme-ov-file)
3. `svelte` : svelte yang di instal di bawah Astro untu integrasi framework
   - icon : nerd-font , salin tempel (https://www.nerdfonts.com/cheat-sheet)
   - Prims.js : syntax highlighting untuk code Editor (https://prismjs.com/)

### Folder && File

- `src/svelte/nvim` : folder untuk handle text editor Neovim
- `src/react/vscode` : folder untuk handle Text editor Vscode

### Command `nvim` text editor

base Commad :

```bash
#  open navbar
space + e
# open terminal
space +h
```

Termianl Commad :

```bash
# lihat ada folder apa aja
ls
# replace folder (default javascript) | jika tidak tampil refresh dulu navbar nya
cd <nama_folder>

```

### Command text editor `VsCode`

base Command

```bash
# open terminal
cnt + `  # tombol backtick

```

### Poblem

> masalah performa karena recursive rendering
> textarea atau content untuk editing code masih tidak bisa mengtrigre Key jika saat di click
> pada Vscode , masalah project yang belum terorganisir
> Syntax higligter , belum terorganisi dengan baik ke codenya pada Nvim
