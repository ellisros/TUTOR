import { SubjectsView } from "@/components/views/subjects";
import { pageTitle } from "@/lib/i18n/server";

export const generateMetadata = ({ params }: PageProps<"/[lang]/subjects">) => pageTitle(params, (t) => t.subjects.title);

export default function SubjectsPage() {
  return <SubjectsView />;
}
