import { StudyView } from "@/components/views/study";
import { pageTitle } from "@/lib/i18n/server";

export const generateMetadata = ({ params }: PageProps<"/[lang]/flashcards/[deckId]">) => pageTitle(params, (t) => t.flashcards.study);

export default async function StudyPage({ params }: PageProps<"/[lang]/flashcards/[deckId]">) {
  return <StudyView deckId={(await params).deckId} />;
}
