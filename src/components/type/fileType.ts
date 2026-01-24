/*
 * Interface untuk type method di class /component/codefile
 */
export interface FileHandler {
  getFileByName(fileName: string): string;
  getStructure(): FileTree;
  getProjectName() : string;
}

type NameFile = string;
export type FileTree = {
  [name: string]: NameFile | FileTree;
};
