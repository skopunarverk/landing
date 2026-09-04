declare module "*.svg" {
  const assetUrl: string | { src: string };
  export default assetUrl;
}

declare module "*.module.css" {
  const classes: Readonly<Record<string, string>>;
  export default classes;
}
