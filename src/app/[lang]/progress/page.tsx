import { ProgressView } from "@/components/views/progress";
import { pageTitle } from "@/lib/i18n/server";

export const generateMetadata = ({ params }: PageProps<"/[lang]/progress">) => pageTitle(params, (t) => t.progress.title);

export default function ProgressPage() {
  return <ProgressView />;
}
