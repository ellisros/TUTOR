import { TestsView } from "@/components/views/tests";
import { pageTitle } from "@/lib/i18n/server";

export const generateMetadata = ({ params }: PageProps<"/[lang]/tests">) => pageTitle(params, (t) => t.tests.title);

export default function TestsPage() {
  return <TestsView />;
}
