import type { ImageMetadata } from 'astro';
import type { Locale } from '@configs/i18n';
import { owner } from '@funcs/authors';
import sunrise from '@img/companies/sunrise-system.svg';
import fourReal from '@img/companies/4real.svg';
import lumo from '@img/companies/lumo.svg';
import creative from '@img/companies/g-creative.svg';
import trafficTrends from '@img/companies/traffictrends.svg';
import takeGroup from '@img/companies/take-group.png';
import lokomotywa from '@img/companies/studio-lokomotywa.svg';

/** Imię, nazwisko i profile społecznościowe właściciela pochodzą z src/data/authors.json. */
export const profile = {
  givenName: owner.firstName,
  familyName: owner.lastName,
  useme: 'https://useme.com/pl/roles/contractor/radoslaw-adamczyk%2C159563/',
  facebook: owner.links.facebook,
  youtube: owner.links.youtube,
  instagram: owner.links.instagram,
  linkedin: owner.links.linkedin,
};
export const featuredCases = ['p-001', 'p-002', 'p-003'];
export const featuredPosts = ['seo-audit-checklist', 'hreflang-guide', 'schema-ai-search'];

type CareerStep = {
  company: string;
  logo: ImageMetadata;
  from: string;
  to?: string;
} & Record<Locale, string>;

export const career: CareerStep[] = [
  {
    company: 'Sunrise System / WeNET', logo: sunrise, from: '2021-10', to: '2022-01',
    pl: 'Tu poznawałem podstawy technicznego SEO. W Search Console sprawdzałem, po jakich zapytaniach ludzie trafiali na strony klientów. Porównywałem te dane z ofertą konkurencji i poprawiałem treści.',
    en: 'This is where I learned the basics of technical SEO. I used Search Console to see which queries brought people to client sites, compared their pages with competitors’ offers and edited the content.',
    es: 'Aquí aprendí las bases del SEO técnico. En Search Console analizaba qué búsquedas llevaban a los usuarios a las webs de mis clientes. Comparaba sus páginas con las de la competencia y mejoraba los contenidos.',
  },
  {
    company: '4Real', logo: fourReal, from: '2022-08', to: '2023-03',
    pl: 'Łączyłem SEO z płatnymi kampaniami w wyszukiwarkach. Analizowałem konkurencję, dobierałem słowa kluczowe i wprowadzałem poprawki techniczne, w tym ułatwienia dostępu na stronach w WordPressie i Joomli.',
    en: 'I combined SEO with paid search campaigns. I researched competitors and keywords and made technical fixes, including accessibility improvements on WordPress and Joomla sites.',
    es: 'Combiné el SEO con campañas de pago en buscadores. Analizaba la competencia, seleccionaba palabras clave y aplicaba mejoras técnicas y de accesibilidad en webs de WordPress y Joomla.',
  },
  {
    company: 'Lumo by Performance Media', logo: lumo, from: '2023-03', to: '2024-09',
    pl: 'Prowadziłem projekty dla firm z Polski i zagranicy, w tym z USA. Na podstawie danych ustalałem priorytety z klientami, planowałem treści z copywriterami i wdrażałem zmiany w kodzie samodzielnie lub z programistami.',
    en: 'I managed SEO projects for businesses in Poland and abroad, including the US. I used analytics to set priorities with clients, planned content with writers and made code changes myself or alongside developers.',
    es: 'Gestioné proyectos para empresas de Polonia y de otros países, entre ellos Estados Unidos. Usaba los datos para acordar prioridades con los clientes, planificaba contenidos con los redactores e implementaba cambios en el código por mi cuenta o con los desarrolladores.',
  },
  {
    company: 'G-Creative', logo: creative, from: '2024-09', to: '2024-11',
    pl: 'Byłem jedynym specjalistą SEO w firmie. Odpowiadałem za cały projekt, od audytu i wyboru strategii po pracę nad treściami, pozyskiwanie linków i wdrożenia techniczne.',
    en: 'As the agency’s sole SEO specialist, I managed each project from the initial audit and strategy through content, link building and technical implementation.',
    es: 'Como único especialista SEO de la agencia, me encargaba de cada proyecto desde la auditoría y la estrategia hasta los contenidos, la captación de enlaces y la implementación técnica.',
  },
  {
    company: 'Traffic Trends', logo: trafficTrends, from: '2025-01', to: '2025-03',
    pl: 'Skupiłem się na sklepach internetowych. Sprawdzałem, na które zapytania konkurencja była lepiej widoczna. Na tej podstawie przygotowywałem zalecenia dla sklepów i wdrażałem zmiany w treściach oraz w kodzie.',
    en: 'I focused on online stores. I looked for queries where competitors ranked higher and used those findings to recommend and implement changes to page content and code.',
    es: 'Me centré en las tiendas online. Identificaba las búsquedas en las que la competencia aparecía mejor posicionada. A partir de esos datos proponía y aplicaba cambios en los contenidos y el código.',
  },
  {
    company: 'Take Group', logo: takeGroup, from: '2025-11',
    pl: 'W Take Group zajmowałem się pozycjonowaniem portali publikujących artykuły sponsorowane.',
    en: 'At Take Group, I worked on SEO for websites that publish sponsored articles.',
    es: 'En Take Group me encargué del posicionamiento de portales que publican artículos patrocinados.',
  },
  {
    company: 'Studio Lokomotywa', logo: lokomotywa, from: '2025-11', to: '2026-02',
    pl: 'Prowadziłem SEO dla serwisów i sklepów opartych na różnych systemach CMS. Bezpośrednio z klientami ustalałem, co zmienić na stronie, a część poprawek wdrażałem sam. Automatyzowałem też powtarzalne zadania w agencji.',
    en: 'I managed SEO for websites and online stores across several content management systems. I worked directly with clients to decide what to change, implemented some of the fixes myself and automated recurring tasks at the agency.',
    es: 'Gestioné el SEO de webs y tiendas online con distintos CMS. Acordaba los cambios directamente con los clientes e implementaba parte de las mejoras. También automaticé tareas repetitivas de la agencia.',
  },
];

interface AboutCopy {
  meta: { title: string; description: string };
  role: string;
  intro: string;
  experience: string;
  projects: string;
  timeline: string;
  bio: string;
  today: string;
  current: string;
  billing: string;
  reviews: {
    linkedin: string;
    google?: { href: string; label: string };
    carousel: string;
    pause: string;
    play: string;
    prev: string;
    next: string;
    translation?: string;
  };
  interests: string;
  personal: string;
  topics: { title: string; paragraphs: string[] }[];
  articles: string;
}

export const aboutPage: Record<Locale, AboutCopy> = {
  pl: {
    meta: {
      title: 'Radosław Adamczyk — konsultant SEO | O mnie',
      description: 'Poznaj moją drogę od pierwszych audytów SEO do samodzielnych wdrożeń w Adamczyk.TOP. Zobacz wybrane projekty i przeczytaj moje poradniki.',
    },
    role: 'Konsultant SEO',
    intro: 'Pomagam firmom z Polski, Hiszpanii i USA docierać do klientów przez wyszukiwarki. Łączę SEO z programowaniem. Kiedy znajduję problem w kodzie, mogę go od razu naprawić.',
    experience: 'Moje doświadczenie',
    projects: 'Zobacz projekty',
    timeline: 'Moja droga w SEO.',
    bio: 'Zaczynałem od analizy zapytań w Google i poprawiania treści. Z czasem coraz częściej sam wdrażałem w kodzie zmiany, które wcześniej opisywałem w audytach SEO.',
    today: 'Dziś',
    current: 'Od 2022 roku działam pod własną marką. Zaczynałem jako RadWEB, a dziś prowadzę projekty SEO jako Adamczyk.TOP. Od pierwszej rozmowy po wdrożenia i omówienie wyników pracujesz bezpośrednio ze mną.',
    billing: 'Rozliczam się przez Useme',
    reviews: {
      google: {
        href: 'https://www.google.com/maps/search/?api=1&query=Adamczyk.TOP%20Rados%C5%82aw%20Adamczyk%20SEO',
        label: 'Wystaw opinię w Google',
      },
      linkedin: 'Poleć mnie na LinkedIn',
      carousel: 'karuzela',
      pause: 'Wstrzymaj automatyczne przewijanie opinii',
      play: 'Włącz automatyczne przewijanie opinii',
      prev: 'Poprzednia opinia',
      next: 'Następna opinia',
    },
    interests: 'Zainteresowania',
    personal: 'Co mnie wciąga poza SEO?',
    topics: [
      {
        title: 'Programowanie',
        paragraphs: [
          'Lubię wiedzieć, co dzieje się między kliknięciem a chwilą, w której na ekranie widać efekt. Jeśli przycisk reaguje z sekundowym opóźnieniem, od razu mam ochotę zajrzeć do kodu. Na co właściwie czeka przeglądarka?',
          'Weźmy choćby oś czasu na tej stronie. Linia wypełnia się w miarę przewijania, a kiedy wracasz do wcześniejszych wpisów, cofa się razem z Tobą. Lubię dopracowywać takie detale i sprawdzać, czy wszystko jest równie czytelne po wyłączeniu animacji.',
        ],
      },
      {
        title: 'Gry i popkultura',
        paragraphs: [
          'W Assassin’s Creed mogę na chwilę zapomnieć o misji i po prostu pospacerować po mieście. W GTA do tego samego przydaje się samochód. A w Civilization wystarczy pomyśleć „jeszcze jedna tura”, żeby stracić poczucie czasu.',
          'Na mojej liście są też Darksiders i League of Legends. Poza grami chętnie wracam do światów Star Wars i Marvela. Lubię ten moment, kiedy wydarzenie znane z jednej historii nagle nabiera innego znaczenia, bo widzę je oczami innej postaci.',
        ],
      },
      {
        title: 'Historia lokalna',
        paragraphs: [
          'Wystarczy mi stare zdjęcie znajomej ulicy. Najpierw próbuję ustalić, gdzie stał fotograf. Potem zauważam budynek, którego już nie ma, i od razu chcę wiedzieć, kto tam mieszkał albo pracował.',
          'Daty są dla mnie punktem odniesienia. Gdy czytam o otwarciu linii kolejowej, bardziej ciekawi mnie, dlaczego poprowadzono ją właśnie tędy. Kto dzięki niej mógł dojeżdżać do pracy? Jak zmieniła się okolica dworca?',
        ],
      },
      {
        title: 'Ameryka Środkowa i Południowa',
        paragraphs: [
          'Szczególnie interesują mnie hiszpańskojęzyczne kraje tej części świata. Na pierwszym miejscu jest u mnie Paragwaj, a dalej Chile, Peru, Argentyna i Kolumbia. Tak, dokładnie w tej kolejności.',
          'Tu też odzywa się moje zamiłowanie do lokalnej historii. Gdy patrzę na mapę Paragwaju, ciekawi mnie na przykład, jak wygląda codzienność po obu stronach granicy z Argentyną. Co łączy ludzi z sąsiednich miejscowości i po czym poznalibyśmy, że jesteśmy już w innym kraju?',
        ],
      },
    ],
    articles: 'Jak rozwiązuję problemy SEO.',
  },
  en: {
    meta: {
      title: 'Radosław Adamczyk — SEO consultant | About me',
      description: 'Follow my path from my first SEO audits to hands-on implementation at Adamczyk.TOP. Explore selected projects and practical SEO guides.',
    },
    role: 'SEO consultant',
    intro: 'I help businesses in the US, Spain and Poland reach customers through search. I combine SEO with programming, so when I find an issue in the code, I can fix it myself.',
    experience: 'My experience',
    projects: 'See my projects',
    timeline: 'My path in SEO.',
    bio: 'I started out analysing search queries and editing web content. Over time, I began making more of the code changes I used to recommend in SEO audits.',
    today: 'Today',
    current: 'I’ve worked under my own brand since 2022, first as RadWEB and now as Adamczyk.TOP. You work directly with me from our first conversation through implementation and the review of results.',
    billing: 'I handle billing through Useme',
    reviews: {
      linkedin: 'Recommend me on LinkedIn',
      carousel: 'carousel',
      pause: 'Pause automatic review rotation',
      play: 'Start automatic review rotation',
      prev: 'Previous review',
      next: 'Next review',
      translation: 'Translated from Polish',
    },
    interests: 'Interests',
    personal: 'What draws me in beyond SEO?',
    topics: [
      {
        title: 'Programming',
        paragraphs: [
          'I like figuring out what happens between a click and the moment something changes on screen. If a button takes a second to respond, I want to open up the code. What’s the browser waiting for?',
          'Take the timeline on this page. The line fills in as you scroll down and recedes when you go back to an earlier entry. I enjoy fine-tuning details like that and making sure everything is just as easy to read with animations turned off.',
        ],
      },
      {
        title: 'Gaming and pop culture',
        paragraphs: [
          'In Assassin’s Creed, I can forget about the mission for a while and just wander around the city. In GTA, a car comes in handy for much the same thing. And in Civilization, all it takes to lose track of time is the thought of “one more turn”.',
          'Darksiders and League of Legends are on my list too. Outside of games, I keep coming back to Star Wars and Marvel. I love it when a familiar event takes on a whole new meaning because I’m seeing it through another character’s eyes.',
        ],
      },
      {
        title: 'Local history',
        paragraphs: [
          'An old photo of a familiar street is enough to get me curious. First I try to work out where the photographer stood. Then I spot a building that’s gone and start wondering who lived or worked there.',
          'Dates help me get my bearings. When I read about a railway line opening, I’m more interested in why it took that particular route. Who could now take the train to work? How did the neighbourhood around the station change?',
        ],
      },
      {
        title: 'Central and South America',
        paragraphs: [
          'I’m particularly interested in the Spanish-speaking countries in this part of the world. Paraguay comes first for me, followed by Chile, Peru, Argentina and Colombia. Yes, in that exact order.',
          'My interest in local history comes into play here too. Looking at a map of Paraguay, for instance, I wonder what daily life is like on either side of the border with Argentina. What connects people in neighbouring towns, and how would you know you’d crossed into another country?',
        ],
      },
    ],
    articles: 'How I solve SEO problems.',
  },
  es: {
    meta: {
      title: 'Radosław Adamczyk — consultor SEO | Sobre mí',
      description: 'Conoce mi trayectoria desde mis primeras auditorías SEO hasta la implementación de mejoras en Adamczyk.TOP. Descubre mis proyectos y guías prácticas.',
    },
    role: 'Consultor SEO',
    intro: 'Ayudo a empresas de España, Polonia y Estados Unidos a llegar a sus clientes a través de los buscadores. Combino el SEO con la programación. Cuando encuentro un problema en el código, puedo resolverlo yo mismo.',
    experience: 'Mi experiencia',
    projects: 'Ver proyectos',
    timeline: 'Mi trayectoria en SEO.',
    bio: 'Empecé analizando búsquedas en Google y mejorando contenidos. Con el tiempo, empecé a implementar yo mismo cada vez más cambios en el código de los sitios que auditaba.',
    today: 'Hoy',
    current: 'Trabajo con mi propia marca desde 2022, primero como RadWEB y ahora como Adamczyk.TOP. Trabajas directamente conmigo desde la primera conversación hasta la implementación y la revisión de los resultados.',
    billing: 'Facturo a través de Useme',
    reviews: {
      linkedin: 'Recomiéndame en LinkedIn',
      carousel: 'carrusel',
      pause: 'Pausar el avance automático de las opiniones',
      play: 'Activar el avance automático de las opiniones',
      prev: 'Opinión anterior',
      next: 'Opinión siguiente',
      translation: 'Traducción del polaco',
    },
    interests: 'Intereses',
    personal: '¿Qué me apasiona además del SEO?',
    topics: [
      {
        title: 'Programación',
        paragraphs: [
          'Me gusta averiguar qué pasa entre el momento en que hago clic y el instante en que algo cambia en la pantalla. Si un botón tarda un segundo en responder, me entran ganas de mirar el código. ¿A qué está esperando el navegador?',
          'Un ejemplo es la línea de tiempo de esta página. Se va llenando a medida que bajas y retrocede cuando vuelves a una etapa anterior. Me gusta pulir esos detalles y comprobar que todo se entienda igual de bien con las animaciones desactivadas.',
        ],
      },
      {
        title: 'Videojuegos y cultura pop',
        paragraphs: [
          'En Assassin’s Creed puedo olvidarme un rato de la misión y dedicarme a pasear por la ciudad. En GTA, para eso mismo viene bien un coche. Y en Civilization basta con pensar «un turno más» para perder la noción del tiempo.',
          'En mi lista también están Darksiders y League of Legends. Fuera de los videojuegos, me gusta volver a los universos de Star Wars y Marvel. Me encanta cuando un acontecimiento que ya conozco cobra otro sentido al verlo a través de los ojos de otro personaje.',
        ],
      },
      {
        title: 'Historia local',
        paragraphs: [
          'Para despertar mi curiosidad basta con una foto antigua de una calle que conozco. Primero intento averiguar desde dónde se hizo la foto. Luego veo un edificio que ya no existe y me pregunto quién vivía o trabajaba allí.',
          'Las fechas me sirven para situarme. Cuando leo sobre la inauguración de una línea de tren, me interesa más saber por qué se eligió ese recorrido. ¿Quién pudo empezar a ir al trabajo en tren? ¿Cómo cambió el barrio alrededor de la estación?',
        ],
      },
      {
        title: 'Centroamérica y Sudamérica',
        paragraphs: [
          'Me interesan especialmente los países hispanohablantes de esta parte del mundo. En mi lista, Paraguay ocupa el primer lugar, seguido de Chile, Perú, Argentina y Colombia. Sí, exactamente en ese orden.',
          'Aquí también entra en juego mi afición por la historia local. Cuando miro un mapa de Paraguay, por ejemplo, me pregunto cómo es la vida cotidiana a ambos lados de la frontera con Argentina. ¿Qué une a los habitantes de pueblos vecinos y en qué se nota que ya estás en otro país?',
        ],
      },
    ],
    articles: 'Cómo resuelvo problemas de SEO.',
  },
};
