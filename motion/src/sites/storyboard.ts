export const SITES_FPS = 30;
export const SITES_FRAMES = 1230;

export type SiteScene = {
  id: string;
  kind: 'problem' | 'reveal' | 'showcase' | 'benefit' | 'ending';
  start: number;
  end: number;
  headline: string;
  accent?: string;
  notice?: string;
  contact?: string;
  demo?: 'studio' | 'cafe' | 'clinic' | 'office';
  enter: 'fade' | 'whip' | 'up' | 'circle' | 'left' | 'right' | 'punch' | 'split' | 'blur';
};

const seconds = (s: number) => Math.round(s * SITES_FPS);
const scene = (id: string, kind: SiteScene['kind'], a: number, b: number, headline: string, enter: SiteScene['enter'], extra: Partial<SiteScene> = {}): SiteScene => ({id, kind, start: seconds(a), end: seconds(b), headline, enter, ...extra});
const showcase = (id: string, a: number, b: number, headline: string, accent: string, demo: SiteScene['demo'], enter: SiteScene['enter']): SiteScene => scene(id, 'showcase', a, b, headline, enter, {accent, demo, notice: 'Exemplo demonstrativo'});

export const SITE_SCENES: readonly SiteScene[] = [
  scene('perfil', 'problem', 0, 2.85, 'SEU NEGÓCIO', 'fade', {accent: 'precisa aparecer.'}),
  scene('cliente', 'problem', 2.85, 5.75, 'UM LINK', 'whip', {accent: 'não conta tudo.'}),
  scene('link', 'problem', 5.75, 8, 'SEUS SERVIÇOS', 'up', {accent: 'merecem espaço.'}),
  scene('valor', 'problem', 8, 12.85, 'SEU NEGÓCIO MERECE', 'circle', {accent: 'um site.'}),
  scene('revelacao', 'reveal', 12.85, 14.1, 'SITES CRIADOS', 'blur', {accent: 'para apresentar seu negócio.'}),
  showcase('site-a', 14.1, 16.75, 'UM SITE', 'com a sua cara.', 'studio', 'circle'),
  showcase('site-b', 16.75, 18.85, 'APRESENTE', 'seu negócio.', 'cafe', 'left'),
  showcase('site-c', 18.85, 19.72, 'MOSTRE', 'seus serviços.', 'clinic', 'up'),
  showcase('site-d', 19.72, 20.72, 'DESTAQUE', 'o que importa.', 'office', 'punch'),
  showcase('site-e', 20.72, 22.45, 'DESIGN', 'profissional.', 'studio', 'split'),
  scene('presenca', 'benefit', 22.45, 26.25, 'SEU NEGÓCIO', 'right', {accent: 'em um só lugar.'}),
  scene('responsivo', 'benefit', 26.25, 27.55, 'NO CELULAR', 'punch', {accent: 'e no computador.'}),
  showcase('site-f', 27.55, 29.7, 'A GENTE CRIA', 'para você.', 'cafe', 'circle'),
  showcase('site-g', 29.7, 32.85, 'FACILITE O', 'primeiro contato.', 'clinic', 'up'),
  showcase('site-h', 32.85, 34.75, 'CHEGOU A HORA', 'do seu site.', 'office', 'left'),
  scene('final', 'ending', 34.75, 41, 'Peça seu site à Teslinha Suporte', 'blur', {contact: '(11) 91024-6542'}),
];

export function findSiteScene(frame: number): SiteScene | undefined {
  return SITE_SCENES.find(item => frame >= item.start && frame < item.end);
}

export function getSceneProgress(frame: number, item: SiteScene): number {
  return Math.max(0, Math.min(1, (frame - item.start) / (item.end - item.start)));
}
