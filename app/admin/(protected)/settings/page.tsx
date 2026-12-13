import ContactSettingsForm from "@/components/admin/ContactSettingsForm";
import { getSettings } from "@/lib/data/settings";

export const metadata = { title: "Settings | Mel's Lux Hairs Admin" };

export default async function AdminSettingsPage() {
  const settings = await getSettings();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-medium tracking-tight text-cocoa">
          Settings
        </h1>
        <p className="mt-1 text-[0.92rem] text-cocoa-muted">
          Contact details and social links shown across the site.
        </p>
      </div>
      <ContactSettingsForm settings={settings} />
    </div>
  );
}
