import { getDictionary } from "@dict/index";
import SwitchI18n from "./switchI18n";

async function HomeContent({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);

  return (
    <div>
      <SwitchI18n lang={lang} />
      <h1>{dictionary.title}</h1>
      <p>{dictionary.description}</p>
      <p>{dictionary.keywords}</p>
    </div>
  );
}

export default HomeContent;
