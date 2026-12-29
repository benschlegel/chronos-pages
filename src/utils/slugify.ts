import { slug } from "github-slugger";

export const slugifyStr = (str: string) => slug(str);

export const slugifyAll = (arr: string[]) => arr.map(slugifyStr);
