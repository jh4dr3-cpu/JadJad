// [AO-CHANGE] 2025-06-07 - Mapa Google embebido (Buenos Aires; TODO direccion exacta en lib/site.ts)

import { mapEmbedUrl } from "@/lib/site";

export default function ContactMap() {
  return (
    <div className="overflow-hidden rounded-lg border border-stone-200 bg-stone-100 shadow-sm">
      <iframe
        title="Ubicacion Rakenne en Buenos Aires"
        src={mapEmbedUrl}
        className="h-72 w-full sm:h-80"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
