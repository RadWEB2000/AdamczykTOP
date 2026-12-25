import type { Locale } from '@configs/i18n';
import type { FlagCode } from '@static/navigation';

/*
 * Teksty stron lokalizacji (PL / EN / ES): mapa z listą miast na stronach państw i treść stron miast.
 * Odmiana nazw i przykłady lokalne: locations/pl-city-forms.ts.
 * Dłuższy opis państwa: src/content/pages/<język>/<adres strony państwa>.md (kolekcja `pages`).
 */

export interface LocationsText {
    explorer: {
        title: string;
        lede: string;
        search: string;
        all: string;
        sort: string;
        sortDefault: string;
        sortAlpha: string;
        reset: string;
        count: string;
        empty: string;
        mapLabel: string;
    };
    /** Nazwa regionu i jednostki 2. rzędu w danym kraju. */
    levels: Record<FlagCode, { region: string; unit: string }>;
    city: {
        eyebrow: string;
        facts: { country: string; municipality: string; km: string };
        servicesTitle: string;
        servicesLede: string;
        services: [label: string, description: string][];
        faq: [question: string, answer: string][];
        photo: string;
        nearTitle: string;
        nearLede: string;
        /** Akapity artykułu miasta: [nagłówek, akapity][] */
        article: [string, string[]][];
    };
    /** Strony regionów. Znaczniki: {name}, {inRegion} – „w województwie…”, {country}, {cities} – lista miast. */
    region: {
        eyebrow: string;
        title: string;
        lede: string;
        metaTitle: string;
        metaDescription: string;
        facts: { cities: string; largest: string };
        citiesTitle: string;
        citiesLede: string;
        population: string;
        otherTitle: string;
        listTitle: string;
        article: [string, string[]][];
        faq: [question: string, answer: string][];
    };
    /** Strony dzielnic. Znaczniki: {name} – dzielnica, {city} – miasto. */
    district: { eyebrow: string; title: string; lede: string; metaTitle: string; metaDescription: string; listTitle: string; siblingsTitle: string };
    cases: { country: string; city: string; nearby: string; general: string };
    countryName: Record<FlagCode, string>;
}

const pl: LocationsText = {
    explorer: {
        title: 'Miasta na mapie',
        lede: 'Kliknij region na mapie albo skorzystaj z filtrów. Każde miasto ma stronę z informacjami o lokalnym SEO.',
        search: 'Szukaj miasta',
        all: 'Wszystkie',
        sort: 'Sortuj',
        sortDefault: 'Domyślnie',
        sortAlpha: 'Alfabetycznie',
        reset: 'Wyczyść filtry',
        count: 'Miasta: {n}',
        empty: 'Brak miast dla wybranych filtrów.',
        mapLabel: 'Mapa: {country}',
    },
    levels: {
        pl: { region: 'Województwo', unit: 'Powiat' },
        es: { region: 'Wspólnota autonomiczna', unit: 'Prowincja' },
        us: { region: 'Stan', unit: 'Hrabstwo' },
    },
    city: {
        eyebrow: 'Miasto · {region}',
        facts: { country: 'Kraj', municipality: 'Gmina', km: '{km} km' },
        photo: 'Fot. {author}, {license}, Wikimedia Commons',
        nearTitle: 'Miasta w okolicy',
        nearLede: 'Sprawdź ofertę SEO w innych miastach. Odległości podaję w linii prostej.',
        servicesTitle: 'Pozycjonowanie stron firm {market}',
        servicesLede: 'Prowadzisz punkt usługowy {inCity} czy dojeżdżasz do klientów? Od tego zależy, jakie frazy wybiorę, co pokażę w Mapach Google i jak opiszę Twoją ofertę.',
        services: [
            ['Pozycjonowanie lokalne', 'Dobieram frazy do usług, których klienci szukają {inCity}. Uzupełniam Profil Firmy w Google o kategorie, ofertę i obszar obsługi.'],
            ['Audyt lokalnego SEO', 'Sprawdzam, czy klient korzystający z telefonu trafi z mapy na stronę właściwej usługi, znajdzie godziny otwarcia i od razu zadzwoni.'],
            ['Analiza konkurencji', 'Sprawdzam, które firmy {fromCity} wyprzedzają Cię w Mapach Google i w wyszukiwarce. Porównuję ich wizytówki i opisy usług z Twoimi.'],
            ['Strony usługowe', 'Opisuję zakres prac, sposób wyceny i zasady dojazdu. {serviceExample}'],
            ['Techniczne SEO', 'Porządkuję linki do podstron oddziałów. W danych strukturalnych każdego punktu uwzględniam jego adres, telefon i godziny otwarcia.'],
            ['Linki lokalne', 'Szukam branżowych i regionalnych serwisów, które czytają Twoi klienci. Sprawdzam też, czy lokalne wzmianki o firmie prowadzą do właściwej strony.'],
        ],
        faq: [
            ['Od czego zacząć pozycjonowanie lokalne {inCity}?', 'Najpierw ustalam, które usługi chcesz promować i skąd klienci mogą do Ciebie dotrzeć. Sprawdzam, co widzą w Google po wpisaniu nazwy usługi, a potem porównuję wyniki z Twoją stroną i wizytówką.'],
            ['Czy mogę pozyskiwać klientów {fromCity}, jeśli świadczę usługi z dojazdem?', 'Tak. Na stronie opisuję, gdzie realizujesz zlecenia, ile kosztuje dojazd i jak zarezerwować termin. W Profilu Firmy w Google ustawiam faktyczny obszar obsługi.'],
            ['Czy każda dzielnica potrzebuje osobnej podstrony?', 'Zwykle wystarczy jedna dobra strona usługi. Osobną podstronę proponuję, gdy klient znajdzie na niej coś przydatnego, na przykład ofertę konkretnego oddziału, jego grafik i wskazówki dojazdu.'],
            ['Jak sprawdzisz, czy lokalne SEO przynosi zapytania?', 'Porównuję kliknięcia numeru telefonu, wysłane formularze i wyznaczenia trasy z liczbą zapytań, które rzeczywiście odbierasz. Wspólnie oceniamy, z których miejsc trafiają do Ciebie klienci.'],
        ],
        article: [
            [
                'Jak klienci szukają usług {inCity}?',
                [
                    '{example}',
                    'Dlatego osobno sprawdzam wyniki dla samej usługi i dla zapytań z nazwą miasta lub dzielnicy. Porównuję firmy widoczne na mapie z tymi, które pojawiają się w wynikach pod nią. To pomaga ustalić, czy zacząć od wizytówki, czy od rozbudowy konkretnej podstrony.',
                ],
            ],
            [
                'Od Map Google do pierwszego telefonu',
                [
                    'Klient, który wybiera firmę {inCity}, często ma już otwartych kilka ofert. Na telefonie powinien od razu zobaczyć, czy wykonujesz potrzebną usługę, kiedy możesz ją zrealizować i jak zapytać o cenę.',
                    'Łączę wizytówkę z odpowiednią stroną placówki. Jeśli masz kilka punktów, każdy dostaje własne dane kontaktowe, godziny otwarcia i opis dojazdu. Klient może od razu wybrać właściwy numer.',
                ],
            ],
            [
                'Kiedy rozszerzyć pozycjonowanie na okolicę?',
                [
                    '{reach}',
                    'Zanim zaproponuję kolejne podstrony, sprawdzam, skąd przychodzą zapytania i które z nich kończą się zleceniem. Jeśli o opłacalności decyduje koszt dojazdu, warto już w ofercie podać stawki dla poszczególnych stref.',
                ],
            ],
        ],
    },
    region: {
        eyebrow: 'Region · {country}',
        title: 'Pozycjonowanie lokalne {inRegion}',
        lede: 'Pomagam firmom docierać do klientów {inRegion}: od wizytówki w Mapach Google po strony usług dla miast, które naprawdę obsługujesz.',
        metaTitle: 'Pozycjonowanie {inRegion} | Adamczyk.TOP',
        metaDescription: 'Pozycjonowanie lokalne {inRegion}. Mapy Google, Profil Firmy i strony usług dla firm działających w jednym lub kilku miastach.',
        facts: { cities: 'Miasta w ofercie', largest: 'Największe miasto' },
        citiesTitle: 'Miasta w regionie',
        citiesLede: 'Wybierz miasto, w którym działasz, i zobacz, jak podchodzę do lokalnego SEO.',
        population: 'Mieszkańcy: {n}',
        otherTitle: 'Inne regiony',
        listTitle: 'Regiony',
        article: [
            [
                'Jedno miasto czy cały region?',
                [
                    'Firma z jednym punktem i firma, która dojeżdża do klientów {inRegion}, potrzebują innego planu. Pierwsza walczy głównie o widoczność na mapie w swojej okolicy. Druga musi jasno pokazać, dokąd dojeżdża, ile to kosztuje i jak szybko może się pojawić.',
                    'Dlatego zaczynam od listy miejsc, z których już masz zlecenia. Dopiero potem ustalam, dla których miast warto przygotować osobne strony. W tym regionie opisuję: {cities}.',
                ],
            ],
            [
                'Jak układam strony dla kilku miast',
                [
                    'Strona regionu zbiera najważniejsze informacje i prowadzi do stron miast. Strona miasta odpowiada na pytania klientów z tego miejsca: adres lub obszar dojazdu, godziny, realizacje i opinie.',
                    'Nie powielam jednego tekstu z podmienioną nazwą. Jeśli o danym mieście nie ma nic konkretnego do powiedzenia, lepiej wymienić je na stronie regionu, niż tworzyć pustą podstronę.',
                ],
            ],
        ],
        faq: [
            ['Czy mogę być widoczny w całym regionie z jedną siedzibą?', 'W zwykłych wynikach wyszukiwania tak, jeśli strona dobrze opisuje usługi i obsługiwane miejsca. W Mapach Google duże znaczenie ma odległość klienta od firmy, więc daleko od siedziby widoczność będzie mniejsza.'],
            ['Od ilu miast zacząć?', 'Zwykle od tych, z których już przychodzą zapytania. Sprawdzamy, czy strony przynoszą telefony i formularze, a potem decydujemy o kolejnych.'],
            ['Czy każdy oddział powinien mieć osobną wizytówkę?', 'Tak, jeśli pod danym adresem rzeczywiście przyjmujesz klientów lub pracuje tam Twój zespół. Każda wizytówka powinna prowadzić do strony właściwego oddziału.'],
        ],
    },
    district: {
        eyebrow: 'Dzielnica · {city}',
        title: 'Pozycjonowanie lokalne: {name}',
        lede: 'SEO lokalne dla firm, które obsługują klientów w okolicy: {name}, {city}.',
        metaTitle: 'Pozycjonowanie {name}, {city} | Adamczyk.TOP',
        metaDescription: 'Pozycjonowanie lokalne firm: {name}, {city}. Mapy Google, Profil Firmy i strony usług dla klientów z okolicy.',
        listTitle: 'Dzielnice',
        siblingsTitle: 'Inne dzielnice',
    },
    cases: { country: 'Realizacje w tym kraju', city: 'Realizacje w tym mieście', nearby: 'Realizacje w okolicy', general: 'Wybrane realizacje' },
    countryName: { pl: 'Polska', es: 'Hiszpania', us: 'USA' },
};

const en: LocationsText = {
    explorer: {
        title: 'Cities on the map',
        lede: 'Click a region on the map or use the filters. Every city has a page with local SEO details.',
        search: 'Search cities',
        all: 'All',
        sort: 'Sort',
        sortDefault: 'Default',
        sortAlpha: 'Alphabetically',
        reset: 'Clear filters',
        count: 'Cities: {n}',
        empty: 'No cities match the selected filters.',
        mapLabel: 'Map: {country}',
    },
    levels: {
        pl: { region: 'Voivodeship', unit: 'County' },
        es: { region: 'Autonomous community', unit: 'Province' },
        us: { region: 'State', unit: 'County' },
    },
    city: {
        eyebrow: 'City · {region}',
        facts: { country: 'Country', municipality: 'Municipality', km: '{km} km' },
        photo: 'Photo: {author}, {license}, Wikimedia Commons',
        nearTitle: 'Nearby cities',
        nearLede: 'Explore local SEO services in nearby cities. Distances are measured in a straight line.',
        servicesTitle: 'Local SEO services for businesses in {city}',
        servicesLede: 'Whether customers visit your location or you travel to them, I tailor your website and Google Business Profile to the area you serve.',
        services: [
            ['Local SEO', 'I match searches in {city} to your services and update your Google Business Profile categories, hours and service area.'],
            ['Local SEO audit', 'I follow the path from a mobile search to a call or booking and flag broken links, conflicting details and missing information.'],
            ['Competitor analysis', 'I compare the businesses showing up on Google Maps in {city} with the sites ranking for the same services.'],
            ['Service pages', 'I explain what each service covers, how pricing works and where customers can visit you or book a callout.'],
            ['Technical SEO', 'I connect branch pages and check structured data for each location, including its address, hours and phone number.'],
            ['Local links', 'I look for relevant local publications and check whether existing mentions point to the right location page.'],
        ],
        faq: [
            ['How do you start a local SEO project in {city}?', 'We identify your priority services and service area. I then compare your site and Google Business Profile with the results customers see on the map and in search.'],
            ['Can I reach customers in {city} if I travel to them?', 'Yes. I describe your service area, travel fees and booking process on your website and check the areas listed on your Google Business Profile.'],
            ['Do I need a page for every neighborhood?', 'Usually one detailed service page is enough. A separate page makes sense when it offers useful details such as branch hours, directions or a distinct service.'],
            ['How do you measure local SEO results?', 'I compare phone clicks, form submissions and direction requests with the inquiries and bookings you receive.'],
        ],
        article: [
            [
                'Local SEO in {city}',
                [
                    'People looking for a service in {city} often compare businesses directly on the map. I check whether the business profile explains what’s on offer, when the business is open and how to book. The website can then go into detail and answer questions people ask before getting in touch.',
                    'For businesses in {city} I plan the strategy around specific neighborhoods and a realistic service radius, not the whole region ({region}). That way your budget reaches people who can actually visit you or book your service.',
                ],
            ],
            [
                'What I do for businesses in {city}',
                [
                    'I start with a local visibility audit: Google Business Profile, NAP consistency across directories, local landing pages and the competition in the map pack. Then I implement technical fixes, LocalBusiness structured data, content for city and neighborhood queries, and links from local publishers.',
                    'I work remotely — meetings happen online and reports come as a concrete list of changes and their impact.',
                ],
            ],
            [
                'Surrounding area',
                [
                    'Many businesses in {city} also serve nearby cities: {near}. Each of them deserves its own page with genuinely useful information — service area, projects and reviews from customers there.',
                ],
            ],
        ],
    },
    region: {
        eyebrow: 'Region · {country}',
        title: 'Local SEO {inRegion}',
        lede: 'I help businesses reach customers {inRegion}: from Google Maps to service pages for the cities you actually serve.',
        metaTitle: 'Local SEO {inRegion} | Adamczyk.TOP',
        metaDescription: 'Local SEO {inRegion}: Google Maps, Business Profile and service pages for companies working in one or several cities.',
        facts: { cities: 'Cities covered', largest: 'Largest city' },
        citiesTitle: 'Cities in the region',
        citiesLede: 'Pick the city you work in and see how I approach local SEO there.',
        population: 'Population: {n}',
        otherTitle: 'Other regions',
        listTitle: 'Regions',
        article: [
            [
                'One city or the whole region?',
                [
                    'A business with one location and a business that travels to customers {inRegion} need different plans. The first mostly competes on the map around its address. The second has to show clearly where it travels, what that costs and how soon it can be there.',
                    'So I start with the places that already bring you work, and only then decide which cities deserve their own pages. In this region I cover: {cities}.',
                ],
            ],
            [
                'How I structure pages for several cities',
                [
                    'The region page gathers the essentials and links to the city pages. A city page answers questions from customers in that place: address or service area, opening hours, projects and reviews.',
                    'I do not repeat one text with the name swapped. If there is nothing specific to say about a city, it is better to list it on the region page than to publish an empty one.',
                ],
            ],
        ],
        faq: [
            ['Can I be visible across the region with a single location?', 'In regular search results, yes, if your site describes your services and service area well. On Google Maps the distance between the customer and your business matters a lot, so visibility drops further from your address.'],
            ['How many cities should I start with?', 'Usually the ones that already send you enquiries. We check whether those pages bring calls and form submissions, then decide on the next ones.'],
            ['Should every branch have its own Business Profile?', 'Yes, if you really serve customers at that address or your team works there. Each profile should link to the page of that branch.'],
        ],
    },
    district: {
        eyebrow: 'District · {city}',
        title: 'Local SEO in {name}',
        lede: 'Local SEO for businesses serving customers in {name}, {city}.',
        metaTitle: 'Local SEO in {name}, {city} | Adamczyk.TOP',
        metaDescription: 'Local SEO for businesses in {name}, {city}: Google Maps, Business Profile and service pages for nearby customers.',
        listTitle: 'Districts',
        siblingsTitle: 'Other districts',
    },
    cases: { country: 'Projects in this country', city: 'Projects in this city', nearby: 'Projects nearby', general: 'Selected projects' },
    countryName: { pl: 'Poland', es: 'Spain', us: 'United States' },
};

const es: LocationsText = {
    explorer: {
        title: 'Ciudades en el mapa',
        lede: 'Haz clic en una región del mapa o usa los filtros. Cada ciudad tiene una página con información de SEO local.',
        search: 'Buscar ciudad',
        all: 'Todas',
        sort: 'Ordenar',
        sortDefault: 'Por defecto',
        sortAlpha: 'Alfabéticamente',
        reset: 'Quitar filtros',
        count: 'Ciudades: {n}',
        empty: 'No hay ciudades con los filtros seleccionados.',
        mapLabel: 'Mapa: {country}',
    },
    levels: {
        pl: { region: 'Voivodato', unit: 'Distrito (powiat)' },
        es: { region: 'Comunidad autónoma', unit: 'Provincia' },
        us: { region: 'Estado', unit: 'Condado' },
    },
    city: {
        eyebrow: 'Ciudad · {region}',
        facts: { country: 'País', municipality: 'Municipio', km: '{km} km' },
        photo: 'Foto: {author}, {license}, Wikimedia Commons',
        nearTitle: 'Ciudades cercanas',
        nearLede: 'Consulta los servicios de SEO en otras ciudades. Las distancias se indican en línea recta.',
        servicesTitle: 'Servicios de SEO local para empresas de {city}',
        servicesLede: 'Adapto tu web y tu Perfil de Empresa en Google según dónde atiendes a tus clientes, tanto en el local como a domicilio.',
        services: [
            ['SEO local', 'Analizo cómo buscan tus servicios en {city} y ajusto las categorías, el horario y la zona de servicio de tu perfil de Google.'],
            ['Auditoría SEO local', 'Reviso el recorrido desde una búsqueda en el móvil hasta una llamada o reserva para detectar enlaces rotos y datos contradictorios.'],
            ['Análisis de la competencia', 'Comparo las empresas que aparecen en Google Maps en {city} con las webs que destacan para los mismos servicios.'],
            ['Páginas de servicios', 'Explico qué incluye cada servicio, cómo se calcula el precio y en qué zonas atiendes a domicilio.'],
            ['SEO técnico', 'Enlazo las páginas de las sucursales y reviso los datos estructurados de cada una, con su dirección, horario y teléfono.'],
            ['Enlaces locales', 'Busco medios relevantes en la zona y compruebo si las menciones de tu empresa enlazan a la página adecuada.'],
        ],
        faq: [
            ['¿Cómo empiezas un proyecto de SEO local en {city}?', 'Definimos los servicios prioritarios y la zona de cobertura. Después comparo tu web y tu perfil de Google con los resultados que ven tus clientes en el mapa y en el buscador.'],
            ['¿Puedo captar clientes en {city} si trabajo a domicilio?', 'Sí. Detallo en tu web las zonas de servicio, los gastos de desplazamiento y cómo reservar. También reviso la cobertura indicada en el Perfil de Empresa en Google.'],
            ['¿Necesito una página para cada barrio?', 'Suele bastar con una buena página de servicio. Una página independiente tiene sentido cuando aporta información propia, como el horario de una sucursal o cómo llegar.'],
            ['¿Cómo mides los resultados del SEO local?', 'Comparo los clics en el teléfono, los formularios enviados y las solicitudes de ruta con las consultas y reservas que recibes.'],
        ],
        article: [
            [
                'SEO local en {city}',
                [
                    'Quien busca un servicio en {city} suele comparar negocios directamente en el mapa. Compruebo si la ficha muestra los servicios, el horario y cómo reservar. En la web amplío esa información y respondo a las preguntas que suelen surgir antes de contactar.',
                    'Para negocios de {city} planifico la estrategia por barrios y por un radio de servicio realista, no para toda la región ({region}). Así el presupuesto llega a quien de verdad puede visitarte o contratar tu servicio.',
                ],
            ],
            [
                'Qué hago por los negocios de {city}',
                [
                    'Empiezo con una auditoría de visibilidad local: perfil de empresa en Google, coherencia de datos NAP en directorios, páginas locales y competencia en el mapa. Después implemento mejoras técnicas, datos estructurados LocalBusiness, contenidos para búsquedas con el nombre de la ciudad y los barrios, y enlaces de medios locales.',
                    'Trabajo en remoto: las reuniones son online y los informes llegan como una lista concreta de cambios y sus efectos.',
                ],
            ],
            [
                'Alrededores',
                [
                    'Muchos negocios de {city} atienden también localidades cercanas: {near}. Cada una merece su propia página con información útil de verdad: zona de servicio, trabajos realizados y reseñas de clientes de allí.',
                ],
            ],
        ],
    },
    region: {
        eyebrow: 'Región · {country}',
        title: 'SEO local {inRegion}',
        lede: 'Ayudo a los negocios a llegar a clientes {inRegion}: desde Google Maps hasta páginas de servicios para las ciudades que de verdad atiendes.',
        metaTitle: 'SEO local {inRegion} | Adamczyk.TOP',
        metaDescription: 'SEO local {inRegion}: Google Maps, Perfil de Empresa y páginas de servicios para negocios que trabajan en una o varias ciudades.',
        facts: { cities: 'Ciudades', largest: 'Ciudad más grande' },
        citiesTitle: 'Ciudades de la región',
        citiesLede: 'Elige la ciudad en la que trabajas y descubre cómo planteo allí el SEO local.',
        population: 'Habitantes: {n}',
        otherTitle: 'Otras regiones',
        listTitle: 'Regiones',
        article: [
            [
                '¿Una ciudad o toda la región?',
                [
                    'Un negocio con un solo local y otro que se desplaza a casa de sus clientes {inRegion} necesitan planes distintos. El primero compite sobre todo en el mapa, cerca de su dirección. El segundo tiene que explicar con claridad hasta dónde llega, cuánto cuesta el desplazamiento y en qué plazo puede acudir.',
                    'Por eso empiezo por los lugares de los que ya recibes encargos y después decido qué ciudades merecen una página propia. En esta región trato: {cities}.',
                ],
            ],
            [
                'Cómo organizo las páginas de varias ciudades',
                [
                    'La página de la región reúne lo esencial y enlaza con las ciudades. La página de una ciudad responde a las preguntas de sus clientes: dirección o zona de servicio, horario, trabajos realizados y reseñas.',
                    'No repito un mismo texto cambiando el nombre. Si no hay nada concreto que contar sobre una ciudad, es mejor mencionarla en la página de la región que publicar una página vacía.',
                ],
            ],
        ],
        faq: [
            ['¿Puedo ser visible en toda la región con un solo local?', 'En los resultados normales de búsqueda, sí, siempre que la web describa bien los servicios y la zona que atiendes. En Google Maps pesa mucho la distancia entre el cliente y el negocio, así que la visibilidad baja al alejarse de tu dirección.'],
            ['¿Con cuántas ciudades conviene empezar?', 'Normalmente con las que ya te envían consultas. Comprobamos si esas páginas generan llamadas y formularios y luego decidimos las siguientes.'],
            ['¿Cada sucursal debe tener su propio Perfil de Empresa?', 'Sí, si de verdad atiendes a clientes en esa dirección o tu equipo trabaja allí. Cada perfil debe enlazar con la página de su sucursal.'],
        ],
    },
    district: {
        eyebrow: 'Distrito · {city}',
        title: 'SEO local en {name}',
        lede: 'SEO local para negocios que atienden a clientes en {name}, {city}.',
        metaTitle: 'SEO local en {name}, {city} | Adamczyk.TOP',
        metaDescription: 'SEO local para negocios en {name}, {city}: Google Maps, Perfil de Empresa y páginas de servicios para clientes de la zona.',
        listTitle: 'Distritos',
        siblingsTitle: 'Otros distritos',
    },
    cases: { country: 'Proyectos en este país', city: 'Proyectos en esta ciudad', nearby: 'Proyectos cercanos', general: 'Proyectos destacados' },
    countryName: { pl: 'Polonia', es: 'España', us: 'Estados Unidos' },
};

export const locationsText: Record<Locale, LocationsText> = { pl, en, es };
