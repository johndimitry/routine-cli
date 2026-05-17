export type OrganizeConfig = Record<string, string[]>;

export type RoutineConfig = {
  organize: OrganizeConfig;
};

export type FilePlan = {
  source: string;
  target: string;
  group: string;
  extension: string;
};

export type FolderReport = {
  root: string;
  totalFiles: number;
  totalSize: number;
  byExtension: Array<{
    extension: string;
    files: number;
    size: number;
  }>;
};
