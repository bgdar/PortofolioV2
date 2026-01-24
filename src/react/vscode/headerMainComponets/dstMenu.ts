import {type  BottonsType } from "./types";

export const fileMenuItems: BottonsType[] = [
  {
    name: "New File",
    open: false,
    description: "Buat file baru",
  },
  {
    name: "New Window",
    open: false,
    description: "Buka jendela VS Code baru",
  },
  {
    name: "Open File…",
    open: false,
    description: "Buka file dari komputer",
  },
  {
    name: "Open Folder…",
    open: false,
    description: "Buka folder/project",
  },
  {
    name: "Open Workspace…",
    open: false,
    description: "Buka workspace (multi-folder)",
  },
  {
    name: "Add Folder to Workspace…",
    open: false,
    description: "Tambahkan folder ke workspace",
  },
  {
    name: "Save",
    open: false,
    description: "Simpan file aktif",
  },
  {
    name: "Save As…",
    open: false,
    description: "Simpan file dengan nama baru",
  },
  {
    name: "Save All",
    open: false,
    description: "Simpan semua file terbuka",
  },
  {
    name: "Auto Save",
    open: false,
    description: "Toggle auto save",
  },
  {
    name: "Close Editor",
    open: false,
    description: "Tutup file aktif",
  },
  {
    name: "Close Folder",
    open: false,
    description: "Tutup folder/project",
  },
  {
    name: "Close Workspace",
    open: false,
    description: "Tutup workspace",
  },
  {
    name: "Reopen Closed Editor",
    open: false,
    description: "Buka file terakhir yang ditutup",
  },
  {
    name: "Exit",
    open: false,
    description: "Keluar dari VS Code",
  },
];

export const editMenuItems = [
  {
    name: "Undo",
    open: false,
    description: "Batalkan aksi terakhir (Ctrl+Z)",
  },
  {
    name: "Redo",
    open: false,
    description: "Ulangi aksi terakhir yang dibatalkan (Ctrl+Y)",
  },
  {
    name: "Cut",
    open: false,
    description: "Potong teks yang dipilih (Ctrl+X)",
  },
  {
    name: "Copy",
    open: false,
    description: "Salin teks yang dipilih (Ctrl+C)",
  },
  {
    name: "Paste",
    open: false,
    description: "Tempel teks yang disalin (Ctrl+V)",
  },
  {
    name: "Find",
    open: false,
    description: "Cari kata/teks di editor (Ctrl+F)",
  },
  {
    name: "Replace",
    open: false,
    description: "Ganti teks (Ctrl+H)",
  },
  {
    name: "Find in Files",
    open: false,
    description: "Cari teks di seluruh project (Ctrl+Shift+F)",
  },
  {
    name: "Replace in Files",
    open: false,
    description: "Ganti teks di seluruh project (Ctrl+Shift+H)",
  },
  {
    name: "Toggle Line Comment",
    open: false,
    description: "Komentari baris aktif (Ctrl+/)",
  },
  {
    name: "Toggle Block Comment",
    open: false,
    description: "Komentari blok teks (Shift+Alt+A)",
  },
  {
    name: "Select All",
    open: false,
    description: "Pilih semua teks (Ctrl+A)",
  },
  {
    name: "Expand Selection",
    open: false,
    description: "Perluas pilihan teks (Shift+Alt+→)",
  },
  {
    name: "Shrink Selection",
    open: false,
    description: "Perkecil pilihan teks (Shift+Alt+←)",
  },
];
