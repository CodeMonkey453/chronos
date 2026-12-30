declare module 'node:fs' {
  export function existsSync(filePath: string): boolean;
  export function statSync(filePath: string): { size: number };
}

declare module 'node:path' {
  export function resolve(...segments: string[]): string;
}

declare const process: {
  cwd(): string;
};
