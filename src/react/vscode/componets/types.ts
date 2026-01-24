/*
 * Semacam Emum untuk menyeleksi jenis project yang akan di gunakan
 */
export const ProjectVscodeType = {
  GO: "go",
  JS: "rust",
  RS: "rs",
} as const;

export const ProjectVscodeName: string[] = Object.entries(
  ProjectVscodeType,
).map((v) => v[1]); // ambil yang value

// key di atara ProjectType do atas (misal : js | rs )
export type ProjectVscodeType =
  (typeof ProjectVscodeType)[keyof typeof ProjectVscodeType];

// project yang di buka di COntent
export type OpenFileType = {
  name: string;
  content: string;
};
