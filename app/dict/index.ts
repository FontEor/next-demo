export const locales = ["zh", "en", "ja"];
export const defaultLocale = "en";

export interface Dictionary {
  title: string;
  description: string;
  keywords: string;
}

const dictionaries: Record<string, () => Promise<Dictionary>> = {
  zh: async () => ({
    title: "欢迎",
    description: "这是中文描述",
    keywords: "关键词",
  }),
  en: async () => ({
    title: "Welcome",
    description: "This is English description",
    keywords: "keywords",
  }),
  ja: async () => ({
    title: "ようこそ",
    description: "これは日本語の説明です",
    keywords: "キーワード",
  }),
};

export async function getDictionary(lang: string): Promise<Dictionary> {
  const loader = dictionaries[lang] || dictionaries[defaultLocale];
  return loader();
}
