import stops from '@/data/coastStops.json';
import type { Locale } from '@/i18n/routing';
import questions from '@/data/visitQuestions.json';
import googleRatings from '@/data/googleRatings.json';
import visitRoutes from '@/data/visitRoutes.json';
import type { ReactElement, ReactNode } from 'react';
import { Link } from '@/i18n/routing';

const labels = {
  es: ['Explorar', 'Acerca de', 'Consejos para la visita', 'Rasgos del lugar', 'Información básica', 'Nombre local', 'Ubicación', 'Tipo y gestión', 'Tiempo sugerido en el lugar', 'Condiciones de acceso', 'Horario de apertura', 'Entradas y gastos', 'Cómo llegar', 'Paisaje y vida local', 'Ruta a pie y precauciones', 'Dónde hacer fotografías', 'Dónde alojarse', 'Fotografía del lugar', 'Opiniones de visitantes', 'Guía de navegación', 'Preguntas frecuentes', 'Consultar opiniones en Google Maps', 'Abrir el destino en Google Maps', 'Fuente consultada', 'Volver al directorio', 'minutos, sin traslados', 'Fuente de la fotografía'],
  en: ['Explore', 'About', 'Visit advice', 'Features to notice', 'Basic information', 'Local name', 'Location', 'Type and management', 'Suggested time on site', 'Access conditions', 'Opening hours', 'Admission and costs', 'Getting there', 'Landscape and local life', 'Walking route and visitor notes', 'Photography viewpoints', 'Where to stay', 'Site photograph', 'Visitor reviews', 'Navigation guide', 'Visitor questions', 'Read reviews on Google Maps', 'Open the destination in Google Maps', 'Source checked', 'Back to the directory', 'minutes, excluding transfers', 'Photograph source'],
  zh: ['探索', '关于', '游览建议', '景区特色', '基础信息', '当地名称', '地区与地址', '类型与管理', '建议现场停留', '到访条件', '开放时间', '门票及费用', '交通方式', '景观与地方生活', '步行路线与游览须知', '拍照机位', '住宿建议', '实景照片', '游客评价', '交通指南', '游客常见问题', '去 Google 地图查看当前评价', '在 Google 地图导航', '资料核对日期', '返回周边目录', '分钟，不含接驳', '照片来源'],
};

const lodging = {
  Necoclí: {
    es: 'El centro de Necoclí facilita combinar mercado, malecón y salida por carretera. Dormir en Arboletes permite conservar una base junto a su playa; reserva el traslado de ida y vuelta hasta el punto de inicio.',
    en: 'Central Necoclí suits a trip combining the market, waterfront and a road departure. Stay in Arboletes to keep a beach base there and arrange return transport to the starting point.',
    zh: '住内科克利中心，适合同时逛市场、滨海步道，再接公路行程。若以阿沃莱特斯海滩为住宿基地，先约好到起点及回程的接驳。'},
  Montería: {
    es:'El centro de Montería facilita caminar a la ronda del Sinú. El norte conviene para cenar en Pasaje del Sol; desde allí organiza el traslado al centro o al aeropuerto según tu salida.',
    en:'Stay in central Montería for a walk to the Sinú riverfront. The northern district suits evenings in Pasaje del Sol. Arrange the separate ride to the centre or airport from there.',
    zh:'住蒙特里亚中心方便步行去锡努河滨。以太阳巷的晚餐和音乐为主可住北区，从北区去市中心或机场另约车辆。'},
  Turbo: {
    es:'El centro de Turbo conviene para acudir al embarcadero confirmado por la mañana. Necoclí funciona como base de playa en la orilla oriental; prevé un traslado por carretera si tu barco sale de Turbo.',
    en:'Central Turbo suits a morning departure from a confirmed landing. Necoclí is a beach base on the east shore. Allow for road transport if your boat leaves from Turbo.',
    zh:'如次晨要到已确认的码头登船，住宿可选图尔博中心。内科克利适合作东岸海滩基地；若船从图尔博开，须另计公路接驳。'},
  Lorica: {
    es:'El centro de Lorica permite ir andando entre la plaza, el mercado y el río. Montería conviene si continúas por su aeropuerto; acuerda el traslado de regreso desde Lorica.',
    en:'Central Lorica puts the square, market and river within the same walking outing. Montería suits an onward flight. Arrange the return road journey from Lorica.',
    zh:'住洛里卡中心，可以把广场、市场和河岸连成步行行程。若要接续航班，可住蒙特里亚，提前安排从洛里卡返回的公路接驳。'},
  Arboletes: {
    es:'El casco urbano de Arboletes permite combinar playa y servicios. Un alojamiento en el corredor costero puede acortar el desplazamiento al sector elegido; confirma el acceso exacto y el regreso antes de reservar.',
    en:'Central Arboletes combines beach access with town services. A stay on the coastal road may shorten the trip to your chosen sector. Check the exact entrance and return arrangements before booking.',
    zh:'住阿沃莱特斯城区方便兼顾海滩和城镇服务。滨海公路一带的住处可能更接近目标区域，预订前须核实实际入口及返程接驳。'}
};

function Section({id,title,children}:{id:string;title:string;children:ReactNode}) {
  return <section id={id} className="space-y-2"><h2 className="font-display text-xl sm:text-2xl font-semibold">{title}</h2>{children}</section>;
}

const practicalQuestions = {
  es: ['¿Cuándo conviene llegar?', '¿Qué gastos debo prever?'],
  en: ['When should I arrive?', 'What costs should I plan for?'],
  zh: ['什么时候到访合适？', '需要准备哪些费用？'],
};

const companionLabels = {
  es: { heading: 'Otra parada para el mismo viaje', question: '¿Qué otra visita puedo sumar a este itinerario?', walkMap: 'Inicio del paseo por la orilla oriental' },
  en: { heading: 'Another stop for this trip', question: 'What else can I add to this itinerary?', walkMap: 'Start of the east-shore walk' },
  zh: { heading: '同一趟旅行可搭配的景点', question: '这趟行程还可以搭配哪一站？', walkMap: '东岸步行起点' },
};

const guideLabels = {
  es: {
    managedBy: 'Responsables del lugar', map: 'Buscar en Google Maps',
    history: 'Historia y entorno', plan: 'Cómo organizar la visita',
    before: 'Antes de salir', start: 'Punto de referencia para llegar',
    municipality: 'Municipio y departamento', firstStop: 'Inicio del recorrido',
    lastStop: 'Fin del recorrido', dayPlan: '¿Cuánto tiempo reservo en el lugar?',
    entryPlan: '¿Dónde empiezo y dónde termino el recorrido?',
    photoPlan: '¿Desde dónde puedo hacer una foto del lugar?',
    mapPlan: '¿Qué destino introduzco en el mapa?',
    onSite: 'Tiempo de visita', explore: 'Explora el lugar',
  },
  en: {
    managedBy: 'Who looks after this place', map: 'Search Google Maps',
    history: 'History and setting', plan: 'How to plan your visit',
    before: 'Before setting out', start: 'Arrival landmark',
    municipality: 'Municipality and department', firstStop: 'Start of the route',
    lastStop: 'End of the route', dayPlan: 'How much time should I set aside on site?',
    entryPlan: 'Where do I start and finish the route?',
    photoPlan: 'Where can I take a photograph?',
    mapPlan: 'What destination should I search for on the map?',
    onSite: 'Time on site', explore: 'Explore the site',
  },
  zh: {
    managedBy: '管理与运营方', map: '在 Google 地图搜索',
    history: '历史与景观', plan: '怎么安排游览',
    before: '游览须知', start: '到达时的参照地点',
    municipality: '市镇及所属省份', firstStop: '游览起点',
    lastStop: '游览终点', dayPlan: '在景点内要预留多久？',
    entryPlan: '从哪里开始游览，又在哪里结束？',
    photoPlan: '从哪里拍照比较合适？',
    mapPlan: '在地图里应该搜索哪个地点？',
    onSite: '现场游览时间', explore: '探索景点',
  },
};

const ratingCopy = {
  es: { locale: 'es-CO', label: 'Valoración de Google Maps', count: 'reseñas', checked: 'Fuente consultada el' },
  en: { locale: 'en', label: 'Google Maps rating', count: 'reviews', checked: 'Source checked on' },
  zh: { locale: 'zh-CN', label: 'Google 地图评分', count: '条评价', checked: '来源核对日期' },
};

export default function CoastStop({slug, locale, topic = false}: {slug: string; locale: Locale; topic?: boolean}) {
  const p = stops.find(place => place.slug === slug);
  if (!p) return null;
  const c = p.copy[locale];
  const [,about,advice,features,basic,name,location,kind,time,conditions,hours,fees,arrive,,walk,photo,stay,gallery,reviews,directions,faq,reviewLink,,source,directory,minutes,imageSource] = labels[locale];
  const guide = guideLabels[locale];
  const rating = googleRatings[slug as keyof typeof googleRatings];
  const ratingText = ratingCopy[locale];
  const mapDestination = p.map.split(',')[0];
  const path = topic ? slug : 'attractions/' + slug;
  const mapHref = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.map);
  const stayTown = p.town.includes('Lorica') ? 'Lorica' : p.town.split(',')[0] as keyof typeof lodging;
  const route = visitRoutes[slug as keyof typeof visitRoutes];
  const onward = stops.find(stop => stop.slug === route?.nearby);
  const companion = companionLabels[locale];
  const onwardHref = onward && (
    onward.slug === 'volcan-de-lodo' || onward.slug === 'castillo-de-arboletes'
      ? { pathname: '/' + onward.slug as '/volcan-de-lodo' | '/castillo-de-arboletes' }
      : { pathname: '/attractions/[slug]' as const, params: { slug: onward.slug } }
  );
  const onwardLink = onward && onwardHref && (
    <Link href={onwardHref} className="underline">{onward.copy[locale].name}</Link>
  );
  const shoreWalkMap = slug === 'golfo-de-uraba'
    ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Malecón de las Américas, Necoclí, Antioquia, Colombia')
    : undefined;
  const routeStart = c.legs[0];
  const routeEnd = c.legs[c.legs.length - 1];
  const visitLength = p.duration + ' ' + minutes;
  const placeQuestion = questions[slug as keyof typeof questions]?.[locale];
  const faqEntries: Array<[string, string | ReactElement]> = [
    [c.question, c.answer],
    [c.lookQuestion, c.look],
    [c.accessQuestion, c.access],
    [practicalQuestions[locale][0], c.hours],
    [practicalQuestions[locale][1], c.fees],
    ...(placeQuestion ? [[placeQuestion[0], placeQuestion[1]]] as [string, string][] : []),
    [guide.dayPlan, visitLength],
    [guide.entryPlan, route?.walkDetail[locale] ?? routeStart + ' → ' + routeEnd],
    [guide.photoPlan, c.photo],
    [guide.mapPlan, <a className="underline" href={mapHref} lang="es">{mapDestination}</a>],
    [companion.question, onwardLink ?? c.visitTip],
  ];
  const facts: Array<[string, string | ReactElement]> = [
    [name, <span lang="es">{p.copy.es.name}</span>],
    [kind, c.kind],
    [guide.municipality, <span lang="es">{p.town}</span>],
    [location, <a href={mapHref} className="underline" lang="es">{p.map}</a>],
    [guide.managedBy, c.management],
    [hours, c.hours],
    [fees, c.fees],
    [time, visitLength],
    [guide.firstStop, routeStart],
    [guide.lastStop, routeEnd],
    [conditions, c.access],
  ];
  return <div className="mb-10 space-y-7" style={{color:'var(--text-primary)'}}>
    <section id="visit-overview" className="space-y-3">
      <p className="font-medium">{c.kind} · <span lang="es">{p.town}</span></p>
      <p className="text-lg">{c.look}</p>
      {rating && (
        <div id="google-rating" className="space-y-1">
          <p className="font-semibold">
            {ratingText.label} · {new Intl.NumberFormat(ratingText.locale, { minimumFractionDigits: 1 }).format(rating.score)}/5
            {' ('}{new Intl.NumberFormat(ratingText.locale).format(rating.count)} {ratingText.count}{')'}
          </p>
          <p className="text-sm">
            <span lang="es">{rating.place}</span> · <a className="underline" href={rating.source}>{ratingText.checked} <time dateTime={rating.checkedOn}>{rating.checkedOn}</time></a>
          </p>
        </div>
      )}
      <dl className="grid gap-3 sm:grid-cols-2">
        <div><dt className="font-semibold">{hours}</dt><dd>{c.hours}</dd></div>
        <div><dt className="font-semibold">{guide.onSite}</dt><dd>{visitLength}</dd></div>
      </dl>
      <nav className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium" aria-label={{es:'Guía e idiomas',en:'Guide and languages',zh:'指南与语言'}[locale]}>
        <a className="underline" href={mapHref}>{guide.map} · <span lang="es">{mapDestination}</span></a>
        <a className="underline" href={mapHref}>{reviewLink}</a>
        {(['es','en','zh'] as const).map(lang => <a key={lang} href={'/'+lang+'/'+path} lang={lang} hrefLang={lang} aria-current={lang === locale ? 'page' : undefined} className="underline">{{es:'Español',en:'English',zh:'中文'}[lang]}</a>)}
      </nav>
    </section>
    <Section id="explore" title={guide.explore}>
      <p>{c.body.split(/(?<=[。.!?])\s*/u)[0]}</p>
      <h3 className="font-semibold">{advice}</h3><p>{c.visitTip}</p>
      <h3 className="font-semibold">{features}</h3><p>{c.look}</p>
    </Section>
    <section id="management" className="space-y-3 rounded-xl p-5 sm:p-6" style={{background:'var(--bg-tertiary)',border:'1px solid var(--border-color)'}}>
      <h2 className="font-display text-xl sm:text-2xl font-semibold">{about} {c.name}</h2>
      <dl className="space-y-2">
        <div><dt className="font-semibold">{guide.managedBy}</dt><dd>{c.management}</dd></div>
      </dl>
      <p>{c.access}</p>
      <p className="text-sm"><a className="underline" href={p.source}>{source}</a> · {p.checkedOn ?? '2026-11-24'}</p>
    </section>
    <Section id="basics" title={basic}><dl className="divide-y" style={{borderColor:'var(--border-color)'}}>{facts.map(([k,v])=><div key={k} className="py-2 sm:grid sm:grid-cols-3 sm:gap-4"><dt className="font-semibold">{k}</dt><dd className="sm:col-span-2">{v}</dd></div>)}</dl></Section>
    <Section id="hours" title={hours}><p>{c.hours}</p></Section>
    <Section id="fees" title={fees}><p>{c.fees}</p></Section>
    <Section id="getting-there" title={arrive}><p>{c.route}</p><p><strong>{guide.start}</strong> · <span lang="es">{mapDestination}</span></p></Section>
    <Section id="landscape" title={guide.history}><p>{c.body}</p>{c.historyDetail && <p>{c.historyDetail}</p>}</Section>
    <Section id="walk" title={walk}>
      {route && <p>{route.walkDetail[locale]}</p>}
      <ol className="list-decimal ps-6 space-y-1">{c.legs.map(leg=><li key={leg}>{leg}</li>)}</ol>
      {shoreWalkMap && <a href={shoreWalkMap} className="underline">{companion.walkMap}</a>}
    </Section>
    <Section id="visitor-notes" title={guide.before}><p>{c.access}</p><p>{c.answer}</p></Section>
    <Section id="viewpoints" title={photo}><p>{c.photo}</p></Section>
    <Section id="lodging" title={stay}><p>{lodging[stayTown][locale]}</p></Section>
    {p.imageSource && <Section id="photograph" title={gallery}><figure>
      <img src={'/region/'+slug+'.webp'} alt={c.photoCaption ?? c.name+' · '+p.town} loading="lazy" className="w-full h-auto rounded-xl" />
      <figcaption className="text-sm mt-2">{c.photoCaption ?? c.name + ' · ' + p.town} · <a className="underline" href={p.imageSource}>{imageSource} · {p.credit}</a></figcaption>
    </figure></Section>}
    <Section id="reviews" title={reviews}><a className="underline" href={mapHref}>{reviewLink} · {slug === 'playa-juan' ? mapDestination : c.name}</a></Section>
    <Section id="navigation" title={directions}><p lang="es">{p.map}</p><a className="font-semibold underline" href={mapHref}>{guide.map} · {mapDestination}</a></Section>
    <Section id="faqs" title={faq}>{(topic ? faqEntries.slice(5) : faqEntries).map(([q,a]) =>
      <details key={q} className="rounded-lg p-4 mb-2" style={{background:'var(--bg-tertiary)'}}><summary className="font-medium cursor-pointer">{q}</summary><p className="mt-2">{a}</p></details>)}</Section>
    {onward && <Section id="companion-stop" title={companion.heading}>
      <p>{onwardLink}</p>
      <p>{onward.copy[locale].look}</p>
    </Section>}
    <Link className="underline" href="/attractions" locale={locale}>{directory}</Link>
  </div>;
}
