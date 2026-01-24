/*
 * Semacam Enum untuk menyeleksi jenis project yang akan di gunakan
 */
export const ProjectType = {
  JS: "js",
  RS: "rs",
  GO: "go",
} as const;

export const ProjectName: string[] = Object.entries(ProjectType).map(
  (v) => v[1],
); // ambil yang value

// ubah ke type
// key di atara ProjectType do atas (misal : js | rs )
export type ProjectType = (typeof ProjectType)[keyof typeof ProjectType];
