import { LearnView } from "@/components/views/learn";
import { pageTitle } from "@/lib/i18n/server";

export const generateMetadata = ({ params }: PageProps<"/[lang]/learn">) => pageTitle(params, (t) => t.learn.title);

export default function LearnPage() {
  return <LearnView />;
}
