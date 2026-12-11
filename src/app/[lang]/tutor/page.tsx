import { TutorFromQuery } from "@/components/views/tutor";
import { pageTitle } from "@/lib/i18n/server";

export const generateMetadata = ({ params }: PageProps<"/[lang]/tutor">) => pageTitle(params, (t) => t.tutor.title);

export default function TutorPage() {
  return <TutorFromQuery />;
}
