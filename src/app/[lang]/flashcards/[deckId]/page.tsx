import { lessons } from "@/lib/content";
import { StudyView } from "@/components/views/study";
import { pageTitle } from "@/lib/i18n/server";

export const generateMetadata = ({ params }: PageProps<"/[lang]/flashcards/[deckId]">) => pageTitle(params, (t) => t.flashcards.study);

// Pre-render the known decks so the site can also be exported as plain files.
export const generateStaticParams = () => [{ deckId: "due" }, { deckId: "custom" }, ...lessons.map((l) => ({ deckId: `lesson-${l.id}` }))];

export default async function StudyPage({ params }: PageProps<"/[lang]/flashcards/[deckId]">) {
  return <StudyView deckId={(await params).deckId} />;
}
