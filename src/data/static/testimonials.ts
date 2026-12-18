import type { Locale } from '@configs/i18n';

// Wypowiedzi współpracowników są cytatami, opinia klienta wyłącznie anonimowym streszczeniem.
type Recommendation = ({
    relationship: 'colleague';
    name: string;
    company: string;
    date: string;
    photo: string;
} | {
    relationship: 'client';
    photo: 'client';
}) & { excerptIndex: number } & Record<Locale, readonly string[]>;

export const anonymousReview = {
    pl: { name: 'Klient', company: 'Podsumowanie opinii' },
    en: { name: 'Client', company: 'Review summary' },
    es: { name: 'Cliente', company: 'Resumen de la opinión' },
} satisfies Record<Locale, { name: string; company: string }>;

export const relationshipLabels = {
    pl: { client: 'Opinia klienta', colleague: 'Opinia z zespołu' },
    en: { client: 'Client review', colleague: 'Colleague review' },
    es: { client: 'Opinión de un cliente', colleague: 'Opinión del equipo' },
} satisfies Record<Locale, Record<Recommendation['relationship'], string>>;

const lumo = 'Lumo By Performance Media';

export const recommendations = [
    {
        relationship: 'client',
        photo: 'client',
        excerptIndex: 0,
        pl: [
            'Klient docenił szybki kontakt i pomoc w rozwiązywaniu problemów technicznych.',
            'Zwrócił też uwagę na dotrzymywanie terminów i przydatne wskazówki dotyczące rozwoju strony.',
        ],
        en: [
            'The client appreciated the quick responses and help resolving technical issues.',
            'They also valued having deadlines met and receiving practical advice on improving the site.',
        ],
        es: [
            'El cliente valoró la rapidez de las respuestas y la ayuda para resolver problemas técnicos.',
            'También destacó el cumplimiento de los plazos y los consejos prácticos para mejorar la web.',
        ],
    },
    {
        name: 'Irena Politowska',
        company: '4Real',
        relationship: 'colleague',
        photo: 'irena-politowska',
        date: '2024-11-17',
        excerptIndex: 2,
        pl: [
            'Radek był członkiem zespołu w agencji marketingowej, gdzie wspólnie realizowaliśmy projekty związane z SEO, SEM oraz technologiami wspierającymi development.',
            'Wnosił do zespołu dużą dawkę entuzjazmu i ciekawości, co przekładało się na jego zaangażowanie w poszukiwanie innowacyjnych rozwiązań i usprawnianie procesów.',
            'Doceniam jego gotowość do nauki i rozwijania swoich umiejętności.',
            '\nRadek odgrywa ważną rolę w realizacji zadań zespołu, a jego zaangażowanie oraz systematyczne rozwijanie kompetencji przekładają się na zauważalne efekty w pracy.',
        ],
        en: [
            'Radek was part of my team at a marketing agency, where we worked together on SEO, SEM and technologies supporting software development.',
            'He brought a great deal of enthusiasm and curiosity to the team, which showed in his dedication to finding innovative solutions and improving processes.',
            'I appreciate his willingness to learn and develop his skills.',
            '\nRadek plays an important part in getting the team’s work done, and his commitment and steady development of his skills lead to tangible results.',
        ],
        es: [
            'Radek formaba parte de mi equipo en una agencia de marketing, donde trabajamos juntos en proyectos de SEO, SEM y tecnologías de apoyo al desarrollo de software.',
            'Aportaba al equipo mucho entusiasmo y curiosidad, algo que se reflejaba en su empeño por buscar soluciones innovadoras y mejorar los procesos.',
            'Valoro su disposición para aprender y desarrollar sus habilidades.',
            '\nRadek desempeña un papel importante en las tareas del equipo y tanto su dedicación como el desarrollo constante de sus competencias se traducen en resultados visibles en el trabajo.',
        ],
    },
    {
        name: 'Paweł Bartoń',
        company: lumo,
        relationship: 'colleague',
        photo: 'pawel-barton',
        date: '2024-09-23',
        excerptIndex: 2,
        pl: [
            'Radek jest osobą, która szuka ciekawych rozwiązań, jest dociekliwy i otwarty na wiedzę.',
            'Chce się stale doskonalić i pogłębiać swoje umiejętności.',
            'Posiada doświadczenie w tworzeniu stron internetowych, które w połączeniu z wiedzą SEO daje świetne rezultaty.',
        ],
        en: [
            'Radek looks for interesting solutions, asks questions and is open to learning.',
            'He’s always looking to improve and deepen his skills.',
            'His experience building websites, combined with his SEO knowledge, delivers excellent results.',
        ],
        es: [
            'Radek busca soluciones interesantes, es curioso y está abierto a aprender.',
            'Siempre quiere superarse y perfeccionar sus habilidades.',
            'Su experiencia en la creación de sitios web, junto con sus conocimientos de SEO, da excelentes resultados.',
        ],
    },
    {
        name: 'Aleksandra Śnieżek',
        company: lumo,
        relationship: 'colleague',
        photo: 'aleksandra-sniezek',
        date: '2024-09-13',
        excerptIndex: 0,
        pl: [
            'Bardzo dobrze wspominam współpracę z Radkiem.',
            'Jest osobą z szeroką wiedzą, z dużym zapałem do działania, który podchodzi do pracy z entuzjazmem i ciekawością.',
            '\nW projektach SEO i UX, które wspólnie realizowaliśmy Radek wykazywał się dużym zaangażowaniem, sumiennością, pomysłowością i indywidualnym podejściem do każdego z nich.',
            '\nPolecam współpracę z Radkiem :)',
        ],
        en: [
            'I have very fond memories of working with Radek.',
            'He has a wealth of knowledge and a strong drive to get things done, and he approaches his work with enthusiasm and curiosity.',
            '\nOn the SEO and UX projects we worked on together, Radek showed great commitment, diligence and creativity, tailoring his approach to each one.',
            '\nI recommend working with Radek :)',
        ],
        es: [
            'Guardo muy buenos recuerdos de mi trabajo con Radek.',
            'Tiene amplios conocimientos y muchas ganas de hacer cosas, y aborda su trabajo con entusiasmo y curiosidad.',
            '\nEn los proyectos de SEO y UX en los que trabajamos juntos, Radek demostró gran compromiso, dedicación e ingenio, y adaptó su enfoque a cada uno de ellos.',
            '\nRecomiendo trabajar con Radek :)',
        ],
    },
    {
        name: 'Damian Gałan',
        company: lumo,
        relationship: 'colleague',
        photo: 'damian-galan',
        date: '2024-09-03',
        excerptIndex: 1,
        pl: [
            'Z Radkiem pracowałem przez ponad rok.',
            'W tym czasie dał się poznać jako osoba, która nie boi się wyzwań.',
            'Gdy dostaje zadanie to natychmiast działa, bez zbędnych pytań.',
            'Radek jest również osobą dobrze rozeznaną w kwestiach technologicznych co czyni go solidnym w zakresie SEO oraz front-end/web developmentu.',
        ],
        en: [
            'I worked with Radek for over a year.',
            'During that time, he showed me that he’s not afraid of a challenge.',
            'When he gets a task, he takes action immediately, without asking unnecessary questions.',
            'Radek also has a good grasp of technology, which makes him dependable in both SEO and front-end web development.',
        ],
        es: [
            'Trabajé con Radek durante más de un año.',
            'Durante ese tiempo demostró que no le asustan los retos.',
            'Cuando recibe una tarea, se pone manos a la obra enseguida, sin hacer preguntas innecesarias.',
            'Radek también domina los temas tecnológicos, lo que lo convierte en un profesional fiable tanto en SEO como en desarrollo web front-end.',
        ],
    },
] as const satisfies readonly Recommendation[];

export type PortraitImage = (typeof recommendations)[number]['photo'];
