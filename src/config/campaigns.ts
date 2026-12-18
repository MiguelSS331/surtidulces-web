export type Campaign = {
  id: string;
  kicker: string;
  title: string;
  lead: string;
  cue: string;
  staticCue: string;
  seal: string;
};

/**
 * La campaña activa puede sustituirse sin reconstruir el sitio.
 * Hoy solo existe Navidad; el componente del hero lee este registro.
 *
 * El texto comercial «Top proveedor…» queda guardado y no se muestra:
 * todavía no está verificado.
 */
export const campaignConfig = {
  activeId: "navidad" as const,
  pendingSeal: {
    text: "Top proveedor en la Central de Abastos de la Ciudad de México",
    approved: false,
  },
  navidad: {
    id: "navidad",
    kicker: "Campaña de Navidad",
    title: "Abre la piñata",
    lead: "Una muestra de dulces, chocolates y botanas para surtir tu tienda esta temporada.",
    cue: "Desplaza para abrirla",
    staticCue: "Muestra de productos de la temporada",
    seal: "Desde la Central de Abasto de la Ciudad de México",
  } satisfies Campaign,
};

export function getActiveCampaign(): Campaign {
  return campaignConfig[campaignConfig.activeId];
}
