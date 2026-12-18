import type { City } from './index';

// Pełne wyrażenia zachowują również oboczności w/we oraz z/ze.
const forms: Record<string, [inCity: string, fromCity: string]> = {
    Warszawa: ['w Warszawie', 'z Warszawy'],
    Kraków: ['w Krakowie', 'z Krakowa'],
    Wrocław: ['we Wrocławiu', 'z Wrocławia'],
    Łódź: ['w Łodzi', 'z Łodzi'],
    Poznań: ['w Poznaniu', 'z Poznania'],
    Gdańsk: ['w Gdańsku', 'z Gdańska'],
    Szczecin: ['w Szczecinie', 'ze Szczecina'],
    Lublin: ['w Lublinie', 'z Lublina'],
    Bydgoszcz: ['w Bydgoszczy', 'z Bydgoszczy'],
    Białystok: ['w Białymstoku', 'z Białegostoku'],
    Katowice: ['w Katowicach', 'z Katowic'],
    Gdynia: ['w Gdyni', 'z Gdyni'],
    Częstochowa: ['w Częstochowie', 'z Częstochowy'],
    Radom: ['w Radomiu', 'z Radomia'],
    Toruń: ['w Toruniu', 'z Torunia'],
    Rzeszów: ['w Rzeszowie', 'z Rzeszowa'],
    Kielce: ['w Kielcach', 'z Kielc'],
    Sosnowiec: ['w Sosnowcu', 'z Sosnowca'],
    Gliwice: ['w Gliwicach', 'z Gliwic'],
    Olsztyn: ['w Olsztynie', 'z Olsztyna'],
    'Bielsko-Biała': ['w Bielsku-Białej', 'z Bielska-Białej'],
    Zabrze: ['w Zabrzu', 'z Zabrza'],
    Bytom: ['w Bytomiu', 'z Bytomia'],
    'Zielona Góra': ['w Zielonej Górze', 'z Zielonej Góry'],
    Rybnik: ['w Rybniku', 'z Rybnika'],
    'Ruda Śląska': ['w Rudzie Śląskiej', 'z Rudy Śląskiej'],
    Opole: ['w Opolu', 'z Opola'],
    Tychy: ['w Tychach', 'z Tychów'],
    'Gorzów Wielkopolski': ['w Gorzowie Wielkopolskim', 'z Gorzowa Wielkopolskiego'],
    Elbląg: ['w Elblągu', 'z Elbląga'],
    'Dąbrowa Górnicza': ['w Dąbrowie Górniczej', 'z Dąbrowy Górniczej'],
    Płock: ['w Płocku', 'z Płocka'],
    Koszalin: ['w Koszalinie', 'z Koszalina'],
    Włocławek: ['we Włocławku', 'z Włocławka'],
    Wałbrzych: ['w Wałbrzychu', 'z Wałbrzycha'],
    Tarnów: ['w Tarnowie', 'z Tarnowa'],
    Chorzów: ['w Chorzowie', 'z Chorzowa'],
    Kalisz: ['w Kaliszu', 'z Kalisza'],
    Legnica: ['w Legnicy', 'z Legnicy'],
    Grudziądz: ['w Grudziądzu', 'z Grudziądza'],
    Słupsk: ['w Słupsku', 'ze Słupska'],
    Jaworzno: ['w Jaworznie', 'z Jaworzna'],
    'Jastrzębie-Zdrój': ['w Jastrzębiu-Zdroju', 'z Jastrzębia-Zdroju'],
    'Nowy Sącz': ['w Nowym Sączu', 'z Nowego Sącza'],
    Siedlce: ['w Siedlcach', 'z Siedlec'],
    'Jelenia Góra': ['w Jeleniej Górze', 'z Jeleniej Góry'],
    Piła: ['w Pile', 'z Piły'],
    Mysłowice: ['w Mysłowicach', 'z Mysłowic'],
    'Ostrów Wielkopolski': ['w Ostrowie Wielkopolskim', 'z Ostrowa Wielkopolskiego'],
    Lubin: ['w Lubinie', 'z Lubina'],
    Konin: ['w Koninie', 'z Konina'],
    Inowrocław: ['w Inowrocławiu', 'z Inowrocławia'],
    Suwałki: ['w Suwałkach', 'z Suwałk'],
    Stargard: ['w Stargardzie', 'ze Stargardu'],
    'Piotrków Trybunalski': ['w Piotrkowie Trybunalskim', 'z Piotrkowa Trybunalskiego'],
    Gniezno: ['w Gnieźnie', 'z Gniezna'],
    Pruszków: ['w Pruszkowie', 'z Pruszkowa'],
    'Ostrowiec Świętokrzyski': ['w Ostrowcu Świętokrzyskim', 'z Ostrowca Świętokrzyskiego'],
    Głogów: ['w Głogowie', 'z Głogowa'],
    'Siemianowice Śląskie': ['w Siemianowicach Śląskich', 'z Siemianowic Śląskich'],
    Żory: ['w Żorach', 'z Żor'],
    Leszno: ['w Lesznie', 'z Leszna'],
    'Tarnowskie Góry': ['w Tarnowskich Górach', 'z Tarnowskich Gór'],
    Łomża: ['w Łomży', 'z Łomży'],
    Pabianice: ['w Pabianicach', 'z Pabianic'],
    Ełk: ['w Ełku', 'z Ełku'],
    Chełm: ['w Chełmie', 'z Chełma'],
    'Tomaszów Mazowiecki': ['w Tomaszowie Mazowieckim', 'z Tomaszowa Mazowieckiego'],
    Zamość: ['w Zamościu', 'z Zamościa'],
    Mielec: ['w Mielcu', 'z Mielca'],
    Tczew: ['w Tczewie', 'z Tczewa'],
    'Stalowa Wola': ['w Stalowej Woli', 'ze Stalowej Woli'],
    'Kędzierzyn-Koźle': ['w Kędzierzynie-Koźlu', 'z Kędzierzyna-Koźla'],
    Przemyśl: ['w Przemyślu', 'z Przemyśla'],
    Będzin: ['w Będzinie', 'z Będzina'],
    'Biała Podlaska': ['w Białej Podlaskiej', 'z Białej Podlaskiej'],
    Zgierz: ['w Zgierzu', 'ze Zgierza'],
    Świdnica: ['w Świdnicy', 'ze Świdnicy'],
    Bełchatów: ['w Bełchatowie', 'z Bełchatowa'],
    Legionowo: ['w Legionowie', 'z Legionowa'],
    Piaseczno: ['w Piasecznie', 'z Piaseczna'],
    Rumia: ['w Rumi', 'z Rumi'],
    'Piekary Śląskie': ['w Piekarach Śląskich', 'z Piekar Śląskich'],
    Racibórz: ['w Raciborzu', 'z Raciborza'],
    Ostrołęka: ['w Ostrołęce', 'z Ostrołęki'],
    Zawiercie: ['w Zawierciu', 'z Zawiercia'],
    Wejherowo: ['w Wejherowie', 'z Wejherowa'],
    Skierniewice: ['w Skierniewicach', 'ze Skierniewic'],
    'Starogard Gdański': ['w Starogardzie Gdańskim', 'ze Starogardu Gdańskiego'],
    Starachowice: ['w Starachowicach', 'ze Starachowic'],
    'Wodzisław Śląski': ['w Wodzisławiu Śląskim', 'z Wodzisławia Śląskiego'],
    Świętochłowice: ['w Świętochłowicach', 'ze Świętochłowic'],
    Puławy: ['w Puławach', 'z Puław'],
    Krosno: ['w Krośnie', 'z Krosna'],
    Tarnobrzeg: ['w Tarnobrzegu', 'z Tarnobrzega'],
    Otwock: ['w Otwocku', 'z Otwocka'],
    Radomsko: ['w Radomsku', 'z Radomska'],
    Kołobrzeg: ['w Kołobrzegu', 'z Kołobrzegu'],
    Dębica: ['w Dębicy', 'z Dębicy'],
    Ząbki: ['w Ząbkach', 'z Ząbek'],
    'Skarżysko-Kamienna': ['w Skarżysku-Kamiennej', 'ze Skarżyska-Kamiennej'],
    Ciechanów: ['w Ciechanowie', 'z Ciechanowa'],
    Kutno: ['w Kutnie', 'z Kutna'],
    Marki: ['w Markach', 'z Marek'],
    Nysa: ['w Nysie', 'z Nysy'],
    'Zduńska Wola': ['w Zduńskiej Woli', 'ze Zduńskiej Woli'],
    Mikołów: ['w Mikołowie', 'z Mikołowa'],
    Świnoujście: ['w Świnoujściu', 'ze Świnoujścia'],
    'Mińsk Mazowiecki': ['w Mińsku Mazowieckim', 'z Mińska Mazowieckiego'],
    Sieradz: ['w Sieradzu', 'z Sieradza'],

    Madryt: ['w Madrycie', 'z Madrytu'],
    Barcelona: ['w Barcelonie', 'z Barcelony'],
    Walencja: ['w Walencji', 'z Walencji'],
    Saragossa: ['w Saragossie', 'z Saragossy'],
    Sewilla: ['w Sewilli', 'z Sewilli'],
    Malaga: ['w Maladze', 'z Malagi'],
    Murcja: ['w Murcji', 'z Murcji'],
    Palma: ['w Palmie', 'z Palmy'],
    Alicante: ['w Alicante', 'z Alicante'],
    Bilbao: ['w Bilbao', 'z Bilbao'],
    Kordoba: ['w Kordobie', 'z Kordoby'],
    Grenada: ['w Grenadzie', 'z Grenady'],
    Pampeluna: ['w Pampelunie', 'z Pampeluny'],
    'Nowy Jork': ['w Nowym Jorku', 'z Nowego Jorku'],
    'Los Angeles': ['w Los Angeles', 'z Los Angeles'],
    Chicago: ['w Chicago', 'z Chicago'],
    Houston: ['w Houston', 'z Houston'],
    Miami: ['w Miami', 'z Miami'],
    Austin: ['w Austin', 'z Austin'],
    'San Francisco': ['w San Francisco', 'z San Francisco'],
    Boston: ['w Bostonie', 'z Bostonu'],
    Filadelfia: ['w Filadelfii', 'z Filadelfii'],
    Waszyngton: ['w Waszyngtonie', 'z Waszyngtonu'],
    'Nowy Orlean': ['w Nowym Orleanie', 'z Nowego Orleanu'],
};

const regions: Record<string, string> = {
    Dolnośląskie: 'Dolnego Śląska',
    'Kujawsko-pomorskie': 'województwa kujawsko-pomorskiego',
    Lubelskie: 'Lubelszczyzny',
    Lubuskie: 'województwa lubuskiego',
    Łódzkie: 'województwa łódzkiego',
    Małopolskie: 'Małopolski',
    Mazowieckie: 'województwa mazowieckiego',
    Opolskie: 'Opolszczyzny',
    Podkarpackie: 'Podkarpacia',
    Podlaskie: 'województwa podlaskiego',
    Pomorskie: 'Pomorza',
    Śląskie: 'województwa śląskiego',
    Świętokrzyskie: 'województwa świętokrzyskiego',
    'Warmińsko-mazurskie': 'Warmii i Mazur',
    Wielkopolskie: 'Wielkopolski',
    Zachodniopomorskie: 'Pomorza Zachodniego',
};

export function cityPhrases(city: Pick<City, 'name' | 'region'>) {
    const name = city.name.pl;
    const pair = forms[name];
    const region = name === 'Świętochłowice' ? 'Górnego Śląska' : regions[city.region];
    // Bez potwierdzonej odmiany nazwa występuje samodzielnie w nagłówku.
    const [inCity, fromCity] = pair ?? ['w Twoim mieście', 'z okolicy'];
    return {
        inCity,
        fromCity,
        location: pair ? inCity : `– ${name}`,
        market: pair ? `${fromCity} i ${region ?? 'okolic'}` : `– ${name}`,
    };
}

// Przykłady wyszukiwań i dojazdu nie są opisami zrealizowanych projektów.
export function localExamples(city: City, near: { city: City; km: number }[]) {
    const { inCity } = cityPhrases(city);
    const nearby = near.filter((n) => n.km <= 35 && forms[n.city.name.pl]).slice(0, 2);
    const areas = new Intl.ListFormat('pl', { type: 'disjunction' }).format(nearby.map((n) => forms[n.city.name.pl][0]));
    let example = `Ktoś szukający warsztatu ${inCity} może chcieć umówić przegląd na przyszły tydzień albo pilnie naprawić auto. W pierwszym przypadku przyda mu się cennik i kalendarz wizyt. W drugim najważniejsze będą godziny otwarcia i numer telefonu.`;
    let serviceExample = 'Przy usługach mobilnych wskazuję, kiedy klient zapłaci za dojazd.';

    if (city.name.pl === 'Świętochłowice') {
        example = 'Ktoś, kto szuka mechanika w Lipinach, chce wiedzieć, gdzie zostawić samochód i kiedy warsztat jest otwarty. Kierowca, któremu auto stanęło w Chropaczowie, będzie raczej szukał pomocy drogowej z szybkim dojazdem. Na stronie warsztatu umieszczam formularz rezerwacji, a przy pomocy drogowej eksponuję numer telefonu.';
        serviceExample = 'Klient ze Zgody lub z Lipin od razu zobaczy, czy dojazd jest w cenie.';
    } else if (city.name.pl === 'Wrocław') {
        example = 'Pacjent szukający fizjoterapeuty na Nadodrzu może wybrać gabinet, do którego ma kilka minut pieszo. Ktoś, kto potrzebuje rehabilitacji domowej na Ołtaszynie, najpierw sprawdzi, czy fizjoterapeuta tam dojeżdża. Te dwie osoby potrzebują innych informacji już na pierwszym ekranie strony.';
        serviceExample = 'Przy wizytach domowych wyjaśniam, czy ta sama cena obowiązuje na Nadodrzu i na Ołtaszynie.';
    }
    const reach = areas
        ? `Jeśli przyjmujesz zlecenia ${inCity}, sprawdzam też, czy warto promować Twoje usługi ${areas}. Najpierw ustalamy, ile czasu zajmuje dojazd i jakie zlecenia opłaca się tam przyjmować.`
        : `Jeśli obsługujesz klientów ${inCity} i poza granicami miasta, zaczynam od ustalenia, dokąd Twój zespół może dojechać w obiecanym czasie. Przy pilnej naprawie ten obszar bywa mniejszy niż przy planowanym montażu.`;
    return { example, serviceExample, reach };
}
