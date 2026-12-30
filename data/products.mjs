// ─────────────────────────────────────────────────────────────
//  УСІ ПРОГРАМИ САЙТУ
//
//  Щоб додати програму: скопіюйте зразок із README, вставте його
//  в кінець списку й покладіть зображення в public/assets/<slug>/.
//  Картка в каталозі, сторінка програми, посилання й карта сайту
//  з'являться самі.
//
//  Обов'язкові поля: slug, name, icon, category, short.
//  Решту можна пропустити: відповідний блок просто не покажеться.
//
//  Статус визначає playUrl: є посилання — Available, немає — Coming soon.
//  Щоб задати його вручну, додайте status: 'available' або 'soon'.
// ─────────────────────────────────────────────────────────────

export default [
  {
    slug: 'lamore',
    name: 'Lamore',
    title: 'Lamore — 2D Landscape Design',
    icon: 'lamore/icon.webp',
    logo: 'lamore/logo.webp',
    handwrittenName: true,
    heroImage: 'lamore/hero.webp', // перша картинка на головній
    cover: 'lamore/cover.webp', // картинка на картці в каталозі

    // Після публікації вставте сюди посилання:
    // https://play.google.com/store/apps/details?id=com.lana.yarddesigner
    playUrl: '',
    packageId: 'com.lana.yarddesigner',
    version: '1.11',
    schemaCategory: 'DesignApplication',

    category: { en: 'House & garden', uk: 'Дім і сад', de: 'Haus & Garten' },
    short: {
      en: 'Draw your yard plan to scale: plants, paving, paths and measurements.',
      uk: 'Намалюйте план ділянки в масштабі: рослини, плитка, доріжки, розміри.',
      de: 'Zeichnen Sie Ihren Gartenplan maßstabsgetreu: Pflanzen, Pflaster, Wege und Maße.',
    },
    description: {
      en: 'Lamore lets you draw a plan of a yard, garden or plot right on your phone. Set the size of the area, place buildings, plants and paths, and see the measurements straight away.',
      uk: 'Lamore допомагає намалювати план двору, саду чи ділянки просто на телефоні. Задайте розмір поля, розставте будівлі, рослини й доріжки та одразу бачте розміри.',
      de: 'Mit Lamore zeichnen Sie den Plan für Hof, Garten oder Grundstück direkt auf dem Handy. Legen Sie die Größe fest, platzieren Sie Gebäude, Pflanzen und Wege und sehen Sie sofort alle Maße.',
    },

    // Знімок у рамці телефона на головній і вгорі сторінки
    phoneScreen: 'lamore/screen-editor.webp',

    // Коротко, чому саме ця програма (картки на головній)
    advantages: [
      {
        icon: 'ruler',
        title: { en: 'Everything is to scale', uk: 'Усе в масштабі', de: 'Alles im Maßstab' },
        text: {
          en: 'Work in centimetres or imperial units. Lengths, angles, area and perimeter are on the plan.',
          uk: 'Працюйте в сантиметрах або імперських одиницях. Довжини, кути, площа й периметр видно на плані.',
          de: 'Arbeiten Sie in Zentimetern oder imperialen Einheiten. Längen, Winkel, Fläche und Umfang stehen im Plan.',
        },
      },
      {
        icon: 'tiles',
        title: { en: 'Paving is counted for you', uk: 'Плитка рахується сама', de: 'Pflaster wird mitgezählt' },
        text: {
          en: 'Choose a format, pattern and colours. The generator lays the area and counts whole and cut tiles.',
          uk: 'Виберіть формат, схему й кольори. Генератор викладе площу й порахує цілі та підрізані плитки.',
          de: 'Format, Muster und Farben wählen. Der Generator verlegt die Fläche und zählt ganze und geschnittene Steine.',
        },
      },
      {
        icon: 'lock',
        title: { en: 'Your plans stay with you', uk: 'Плани лишаються у вас', de: 'Ihre Pläne bleiben bei Ihnen' },
        text: {
          en: 'Projects are stored on your device. No ads, no tracking and no sign-up.',
          uk: 'Проєкти зберігаються на вашому пристрої. Без реклами, стеження й реєстрації.',
          de: 'Projekte liegen auf Ihrem Gerät. Keine Werbung, kein Tracking, keine Anmeldung.',
        },
      },
      {
        icon: 'export',
        title: { en: 'Ready to print', uk: 'Готово до друку', de: 'Bereit zum Drucken' },
        text: {
          en: 'Export to PDF, PNG, JPG or DXF, or print the plan at the scale you need.',
          uk: 'Експортуйте в PDF, PNG, JPG чи DXF або друкуйте план у потрібному масштабі.',
          de: 'Export als PDF, PNG, JPG oder DXF, oder Druck im gewünschten Maßstab.',
        },
      },
    ],

    // Великі блоки «знімок + текст» на сторінці програми
    features: [
      {
        image: 'lamore/screen-tiles.webp',
        title: { en: 'Lay the paving before you buy it', uk: 'Викладіть плитку до того, як її купити', de: 'Pflaster verlegen, bevor Sie es kaufen' },
        text: {
          en: 'Enter the length and width, draw an outline or pick an area on the plan. Lamore fills it with the chosen tile and shows how many whole and cut pieces you need.',
          uk: 'Введіть довжину й ширину, намалюйте контур або виберіть ділянку на плані. Lamore заповнить її вибраною плиткою й покаже, скільки потрібно цілих і підрізаних.',
          de: 'Länge und Breite eingeben, Umriss zeichnen oder Fläche im Plan wählen. Lamore füllt sie mit dem gewählten Stein und zeigt, wie viele ganze und geschnittene Sie brauchen.',
        },
        points: {
          en: ['Formats and laying patterns', 'Colour mixes', 'Borders and joints'],
          uk: ['Формати й схеми укладання', 'Мікси кольорів', 'Бордюри й шви'],
          de: ['Formate und Verlegemuster', 'Farbmischungen', 'Randsteine und Fugen'],
        },
      },
      {
        image: 'lamore/screen-planting.webp',
        title: { en: 'Fill a flower bed in one tap', uk: 'Заповніть клумбу одним дотиком', de: 'Ein Beet mit einem Tipp füllen' },
        text: {
          en: 'Start from a ready combination, such as a sunny bed or a rockery, or choose plants, quantities and distances yourself. If you don’t like the result, generate again.',
          uk: 'Почніть із готової композиції, як-от сонячна клумба чи рокарій, або самі задайте рослини, кількість і відстань. Не сподобалося — згенеруйте ще раз.',
          de: 'Beginnen Sie mit einer fertigen Kombination wie Sonnenbeet oder Steingarten, oder wählen Sie Pflanzen, Anzahl und Abstand selbst. Gefällt es nicht, einfach neu erzeugen.',
        },
        points: {
          en: ['Lawn, flowers and shrubs', 'Stones and mulch', 'Ponds and fountains'],
          uk: ['Газон, квіти й кущі', 'Каміння й мульча', 'Водойми й фонтани'],
          de: ['Rasen, Blumen und Sträucher', 'Steine und Mulch', 'Teiche und Brunnen'],
        },
      },
      {
        image: 'lamore/screen-library.webp',
        title: { en: 'A library for the whole plot', uk: 'Бібліотека для всієї ділянки', de: 'Eine Bibliothek für das ganze Grundstück' },
        text: {
          en: 'Plants look natural in the library and turn into a clear top view on the plan. Next to them are buildings, furniture, lighting, fences, water and vehicles.',
          uk: 'У бібліотеці рослини виглядають як справжні, а на плані стають чітким видом зверху. Поруч будівлі, меблі, освітлення, огорожі, вода й транспорт.',
          de: 'In der Bibliothek sehen Pflanzen natürlich aus, im Plan erscheinen sie als klare Draufsicht. Dazu Gebäude, Möbel, Beleuchtung, Zäune, Wasser und Fahrzeuge.',
        },
        points: {
          en: ['Side and top views', 'Favourites', 'Your own elements'],
          uk: ['Вигляд збоку й зверху', 'Обране', 'Власні елементи'],
          de: ['Seiten- und Draufsicht', 'Favoriten', 'Eigene Elemente'],
        },
      },
    ],

    // Інтерактивне поле для малювання на сторінці програми
    drawingDemo: true,

    materials: [
      { image: 'lamore/mat-paving.webp', name: { en: 'Paving', uk: 'Бруківка', de: 'Pflaster' } },
      { image: 'lamore/mat-tiles.webp', name: { en: 'Tiles', uk: 'Тротуарна плитка', de: 'Gehwegplatten' } },
      { image: 'lamore/mat-stone.webp', name: { en: 'Stone', uk: 'Камінь', de: 'Naturstein' } },
      { image: 'lamore/mat-pebble.webp', name: { en: 'Pebbles', uk: 'Галька', de: 'Kiesel' } },
      { image: 'lamore/mat-deck.webp', name: { en: 'Decking', uk: 'Терасна дошка', de: 'Terrassendielen' } },
      { image: 'lamore/mat-lawn.webp', name: { en: 'Lawn', uk: 'Газон', de: 'Rasen' } },
      { image: 'lamore/mat-oak.webp', name: { en: 'Oak', uk: 'Дуб', de: 'Eiche' } },
      { image: 'lamore/mat-maple.webp', name: { en: 'Maple', uk: 'Клен', de: 'Ahorn' } },
      { image: 'lamore/mat-spruce.webp', name: { en: 'Spruce', uk: 'Ялина', de: 'Fichte' } },
      { image: 'lamore/mat-hydrangea.webp', name: { en: 'Hydrangea', uk: 'Гортензія', de: 'Hortensie' } },
      { image: 'lamore/mat-roses.webp', name: { en: 'Roses', uk: 'Троянди', de: 'Rosen' } },
      { image: 'lamore/mat-pond.webp', name: { en: 'Pond', uk: 'Ставок', de: 'Teich' } },
    ],

    gallery: [
      { image: 'lamore/screen-home.webp', name: { en: 'Projects and folders', uk: 'Проєкти й папки', de: 'Projekte und Ordner' } },
      { image: 'lamore/screen-editor.webp', name: { en: 'Editor', uk: 'Редактор', de: 'Editor' } },
      { image: 'lamore/screen-surfaces.webp', name: { en: 'Surfaces', uk: 'Покриття', de: 'Beläge' } },
      { image: 'lamore/screen-textures.webp', name: { en: 'Textures', uk: 'Текстури', de: 'Texturen' } },
      { image: 'lamore/screen-tiles.webp', name: { en: 'Tile generator', uk: 'Генератор плитки', de: 'Pflastergenerator' } },
      { image: 'lamore/screen-dark.webp', name: { en: 'Dark theme', uk: 'Темна тема', de: 'Dunkles Design' } },
      { image: 'lamore/screen-tablet.webp', wide: true, name: { en: 'On a tablet', uk: 'На планшеті', de: 'Auf dem Tablet' } },
    ],

    // Сумісність і технічні дані
    specs: [
      { name: { en: 'Device', uk: 'Пристрій', de: 'Gerät' }, value: { en: 'Android phones and tablets', uk: 'Телефони й планшети Android', de: 'Android-Handys und -Tablets' } },
      { name: { en: 'Price', uk: 'Ціна', de: 'Preis' }, value: { en: 'Free, no ads', uk: 'Безкоштовно, без реклами', de: 'Kostenlos, ohne Werbung' } },
      { name: { en: 'Languages', uk: 'Мови', de: 'Sprachen' }, value: { en: '10, including English, Ukrainian and German', uk: '10, зокрема українська, англійська й німецька', de: '10, darunter Deutsch, Englisch und Ukrainisch' } },
      { name: { en: 'Units', uk: 'Одиниці', de: 'Einheiten' }, value: { en: 'Metric and imperial', uk: 'Метричні та імперські', de: 'Metrisch und imperial' } },
      { name: { en: 'Import', uk: 'Імпорт', de: 'Import' }, value: { en: 'Photos, PDF, DXF', uk: 'Фото, PDF, DXF', de: 'Fotos, PDF, DXF' } },
      { name: { en: 'Export', uk: 'Експорт', de: 'Export' }, value: { en: 'PDF, PNG, JPG, DXF, print to scale', uk: 'PDF, PNG, JPG, DXF, друк у масштабі', de: 'PDF, PNG, JPG, DXF, maßstäblicher Druck' } },
      { name: { en: 'Project file', uk: 'Файл проєкту', de: 'Projektdatei' }, value: { en: '.lam', uk: '.lam', de: '.lam' } },
    ],

    faq: [
      {
        q: { en: 'Do I need drawing experience?', uk: 'Чи потрібен досвід креслення?', de: 'Brauche ich Zeichenerfahrung?' },
        a: {
          en: 'No. Set the size of your plot, place elements from the library and let the generators fill paving and beds. Snapping to the grid, objects and points keeps everything neat.',
          uk: 'Ні. Задайте розмір ділянки, розставте елементи з бібліотеки, а плитку й клумби заповнять генератори. Прив’язка до сітки, об’єктів і точок тримає все рівним.',
          de: 'Nein. Legen Sie die Grundstücksgröße fest, platzieren Sie Elemente aus der Bibliothek und lassen Sie Generatoren Pflaster und Beete füllen. Das Einrasten an Raster, Objekten und Punkten hält alles sauber.',
        },
      },
      {
        q: { en: 'Can I draw over an existing plan?', uk: 'Чи можна креслити поверх наявного плану?', de: 'Kann ich über einen vorhandenen Plan zeichnen?' },
        a: {
          en: 'Yes. Import a photo, PDF or DXF, use it as an underlay and draw on top.',
          uk: 'Так. Імпортуйте фото, PDF або DXF, зробіть його підкладкою й кресліть зверху.',
          de: 'Ja. Importieren Sie ein Foto, eine PDF- oder DXF-Datei als Unterlage und zeichnen Sie darüber.',
        },
      },
      {
        q: { en: 'Where are my projects stored?', uk: 'Де зберігаються мої проєкти?', de: 'Wo werden meine Projekte gespeichert?' },
        a: {
          en: 'Only on your device. Make a backup from time to time: Settings → “Save all projects to file”.',
          uk: 'Лише на вашому пристрої. Час від часу робіть резервну копію: Налаштування → «Зберегти всі проєкти у файл».',
          de: 'Nur auf Ihrem Gerät. Legen Sie ab und zu in den Einstellungen eine Sicherung aller Projekte als Datei an.',
        },
      },
      {
        q: { en: 'Do I need an account?', uk: 'Чи потрібен акаунт?', de: 'Brauche ich ein Konto?' },
        a: {
          en: 'No, every feature works without one. If you create an account, it exists only on your device.',
          uk: 'Ні, усі функції працюють без нього. Якщо ви створите акаунт, він існуватиме тільки на вашому пристрої.',
          de: 'Nein, alle Funktionen gehen ohne. Wenn Sie ein Konto anlegen, existiert es nur auf Ihrem Gerät.',
        },
      },
      {
        q: { en: 'How exact are the tile counts?', uk: 'Наскільки точна кількість плитки?', de: 'Wie genau ist die Steinmenge?' },
        a: {
          en: 'Sizes and quantities are approximate. Check them on site before you buy materials or start work.',
          uk: 'Розміри й кількість орієнтовні. Перевірте їх на місці, перш ніж купувати матеріали чи починати роботи.',
          de: 'Maße und Mengen sind Richtwerte. Prüfen Sie sie vor Ort, bevor Sie Material kaufen oder mit der Arbeit beginnen.',
        },
      },
      {
        q: { en: 'Can I use it for client work?', uk: 'Чи можна робити проєкти для клієнтів?', de: 'Darf ich damit für Kunden arbeiten?' },
        a: {
          en: 'Yes, personal and commercial projects are both allowed. Everything you draw belongs to you.',
          uk: 'Так, дозволено і особисті, і комерційні проєкти. Усе, що ви накреслили, належить вам.',
          de: 'Ja, private und gewerbliche Projekte sind erlaubt. Alles, was Sie zeichnen, gehört Ihnen.',
        },
      },
    ],

    // Документи: файл data/legal/<slug>.mjs, сторінки privacy, terms, delete-data
    legal: true,
  },
];
