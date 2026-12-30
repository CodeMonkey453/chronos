declare module 'node:fs' {
  export function existsSync(filePath: string): boolean;
  export function readFileSync(filePath: string, encoding: 'utf8'): string;
  export function statSync(filePath: string): { size: number };
}

declare module 'node:path' {
  export function resolve(...segments: string[]): string;
}

declare const process: {
  cwd(): string;
};
