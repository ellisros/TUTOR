import { FlashcardsView } from "@/components/views/flashcards";
import { pageTitle } from "@/lib/i18n/server";

export const generateMetadata = ({ params }: PageProps<"/[lang]/flashcards">) => pageTitle(params, (t) => t.flashcards.title);

export default function FlashcardsPage() {
  return <FlashcardsView />;
}
