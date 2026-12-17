const baseUrl: string = import.meta.env.BASE_URL;

export const config = {
  baseUrl,
  simulationTickMs: 100,
} as const;

export function assetUrl(path: string): string {
  return `${config.baseUrl}${path.replace(/^\/+/, '')}`;
}
