import { Suspense } from "react";
import { AccountView } from "@/components/views/account";
import { pageTitle } from "@/lib/i18n/server";

export const generateMetadata = ({ params }: PageProps<"/[lang]/account">) => pageTitle(params, (t) => t.account.title);

export default function AccountPage() {
  return (
    // AccountView reads ?error= from the URL, which is only known at request time.
    <Suspense>
      <AccountView />
    </Suspense>
  );
}
