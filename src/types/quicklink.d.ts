declare module "quicklink" {
  export function prefetch(
    url: string | string[],
    isPriority?: boolean,
  ): Promise<unknown>;
}
