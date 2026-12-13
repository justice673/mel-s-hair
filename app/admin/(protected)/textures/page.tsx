import Image from "next/image";
import TextureEditSheet from "@/components/admin/TextureEditSheet";
import { getAllTextures } from "@/lib/data/textures";

export const metadata = { title: "Textures | Mel's Lux Hairs Admin" };

export default async function AdminTexturesPage() {
  const textures = await getAllTextures();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-medium tracking-tight text-cocoa">
          Textures
        </h1>
        <p className="mt-1 text-[0.92rem] text-cocoa-muted">
          Edit the copy and photo for each texture guide page.
        </p>
      </div>

      <ul className="divide-y divide-line border border-line">
        {textures.map((texture) => (
          <li key={texture.slug} className="flex items-center gap-4 p-4">
            <div className="relative size-14 shrink-0 overflow-hidden bg-blush">
              <Image
                src={texture.image}
                alt=""
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-cocoa">{texture.name}</p>
              <p className="truncate text-[0.85rem] text-cocoa-muted">
                {texture.eyebrow}
              </p>
            </div>
            <TextureEditSheet texture={texture} />
          </li>
        ))}
      </ul>
    </div>
  );
}
