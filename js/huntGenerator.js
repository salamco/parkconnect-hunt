/* ===== Hunt Generator Engine ===== */

const HuntGenerator = {
  // Activity types for stations (English base)
  activityTypes: ['Count', 'Observe', 'Sketch', 'Compare', 'Write', 'Measure', 'Collect', 'Listen', 'Photograph', 'Discuss'],

  // Translations for activity types
  activityTypesI18n: {
    es: ['Contar', 'Observar', 'Dibujar', 'Comparar', 'Escribir', 'Medir', 'Recolectar', 'Escuchar', 'Fotografiar', 'Discutir'],
    bg: ['Преброй', 'Наблюдавай', 'Скицирай', 'Сравни', 'Напиши', 'Измери', 'Събери', 'Слушай', 'Снимай', 'Обсъди'],
    fr: ['Compter', 'Observer', 'Dessiner', 'Comparer', 'Écrire', 'Mesurer', 'Collecter', 'Écouter', 'Photographier', 'Discuter'],
    de: ['Zählen', 'Beobachten', 'Skizzieren', 'Vergleichen', 'Schreiben', 'Messen', 'Sammeln', 'Zuhören', 'Fotografieren', 'Diskutieren'],
    it: ['Contare', 'Osservare', 'Disegnare', 'Confrontare', 'Scrivere', 'Misurare', 'Raccogliere', 'Ascoltare', 'Fotografare', 'Discutere'],
    mk: ['Преброј', 'Набљудувај', 'Скицирај', 'Спореди', 'Напиши', 'Измери', 'Собери', 'Слушај', 'Фотографирај', 'Дискутирај']
  },

  // Environmental themes
  themes: {
    biodiversity: { label: 'Biodiversity', icon: '🦋', color: '#16a34a' },
    water: { label: 'Water & Wetlands', icon: '💧', color: '#0ea5e9' },
    climate: { label: 'Climate & Weather', icon: '🌡️', color: '#f59e0b' },
    soil: { label: 'Soil & Geology', icon: '🪨', color: '#92400e' },
    trees: { label: 'Trees & Forests', icon: '🌳', color: '#15803d' },
    wildlife: { label: 'Wildlife', icon: '🐾', color: '#7c3aed' },
    pollution: { label: 'Pollution & Waste', icon: '♻️', color: '#dc2626' },
    heritage: { label: 'Cultural Heritage', icon: '🏛️', color: '#9333ea' },
    energy: { label: 'Energy & Resources', icon: '⚡', color: '#ea580c' },
    food: { label: 'Food & Agriculture', icon: '🌾', color: '#65a30d' }
  },

  // Theme label translations
  themesI18n: {
    es: {
      biodiversity: 'Biodiversidad', water: 'Agua y Humedales', climate: 'Clima y Meteorología',
      soil: 'Suelo y Geología', trees: 'Árboles y Bosques', wildlife: 'Fauna Silvestre',
      pollution: 'Contaminación y Residuos', heritage: 'Patrimonio Cultural',
      energy: 'Energía y Recursos', food: 'Alimentación y Agricultura'
    },
    bg: {
      biodiversity: 'Биоразнообразие', water: 'Вода и влажни зони', climate: 'Климат и време',
      soil: 'Почва и геология', trees: 'Дървета и гори', wildlife: 'Дива природа',
      pollution: 'Замърсяване и отпадъци', heritage: 'Културно наследство',
      energy: 'Енергия и ресурси', food: 'Храна и земеделие'
    },
    fr: {
      biodiversity: 'Biodiversité', water: 'Eau et Zones Humides', climate: 'Climat et Météo',
      soil: 'Sol et Géologie', trees: 'Arbres et Forêts', wildlife: 'Faune Sauvage',
      pollution: 'Pollution et Déchets', heritage: 'Patrimoine Culturel',
      energy: 'Énergie et Ressources', food: 'Alimentation et Agriculture'
    },
    de: {
      biodiversity: 'Biodiversität', water: 'Wasser und Feuchtgebiete', climate: 'Klima und Wetter',
      soil: 'Boden und Geologie', trees: 'Bäume und Wälder', wildlife: 'Wildtiere',
      pollution: 'Verschmutzung und Abfall', heritage: 'Kulturerbe',
      energy: 'Energie und Ressourcen', food: 'Ernährung und Landwirtschaft'
    },
    it: {
      biodiversity: 'Biodiversità', water: 'Acqua e Zone Umide', climate: 'Clima e Meteo',
      soil: 'Suolo e Geologia', trees: 'Alberi e Foreste', wildlife: 'Fauna Selvatica',
      pollution: 'Inquinamento e Rifiuti', heritage: 'Patrimonio Culturale',
      energy: 'Energia e Risorse', food: 'Cibo e Agricoltura'
    },
    mk: {
      biodiversity: 'Биодиверзитет', water: 'Вода и мочуришта', climate: 'Клима и време',
      soil: 'Почва и геологија', trees: 'Дрвја и шуми', wildlife: 'Дивиот свет',
      pollution: 'Загадување и отпад', heritage: 'Културно наследство',
      energy: 'Енергија и ресурси', food: 'Храна и земјоделство'
    }
  },

  // Station name templates per theme (English)
  stationNames: {
    biodiversity: ['Insect Investigation Point', 'Pollinator Patrol', 'Habitat Hotspot', 'Species Spotter', 'Biodiversity Census', 'Bug Safari Station', 'Ecosystem Explorer'],
    water: ['Stream Study Point', 'Water Quality Lab', 'Rainfall Gauge Station', 'Puddle Patrol', 'Aquatic Life Check', 'Drainage Detective', 'Water Cycle Watch'],
    climate: ['Weather Watch Tower', 'Temperature Track', 'Cloud Reading Post', 'Wind Direction Point', 'Microclimate Station', 'Sun Angle Lab', 'Shadow Study Point'],
    soil: ['Soil Sample Station', 'Rock & Mineral Point', 'Earthworm Count', 'Erosion Evidence', 'Composting Corner', 'Ground Layer Lab', 'Geological Viewpoint'],
    trees: ['Tree Ring Reader', 'Canopy Survey Point', 'Bark Rubbing Station', 'Leaf Identification Lab', 'Tree Health Check', 'Old Growth Guardian', 'Seed & Fruit Station'],
    wildlife: ['Bird Listening Post', 'Animal Track Station', 'Nest & Den Finder', 'Feather & Fur Lab', 'Wildlife Camera Point', 'Food Chain Station', 'Migration Watch'],
    pollution: ['Litter Audit Point', 'Air Quality Check', 'Noise Level Station', 'Plastic Patrol', 'Recycling Station', 'Clean-Up Challenge', 'Waste Classification Lab'],
    heritage: ['Heritage Story Point', 'Cultural Landmark', 'History Trail Station', 'Community Memory Spot', 'Architecture Watch', 'Living History Lab', 'Tradition Trail Stop'],
    energy: ['Solar Spot Check', 'Energy Audit Point', 'Resource Tracker', 'Carbon Footprint Station', 'Renewable Discovery', 'Conservation Challenge', 'Green Energy Lab'],
    food: ['Edible Plant Station', 'Garden Inspection', 'Pollinator & Food Link', 'Composting Lab', 'Farm-to-Fork Trail', 'Seed Bank Station', 'Growing Challenge']
  },

  // Station names in Spanish
  stationNamesI18n: {
    es: {
      biodiversity: ['Punto de Investigación de Insectos', 'Patrulla de Polinizadores', 'Punto Caliente de Hábitats', 'Observatorio de Especies', 'Censo de Biodiversidad', 'Safari de Bichos', 'Explorador del Ecosistema'],
      water: ['Punto de Estudio del Arroyo', 'Laboratorio de Calidad del Agua', 'Estación Pluviométrica', 'Patrulla de Charcos', 'Control de Vida Acuática', 'Detective de Drenaje', 'Observatorio del Ciclo del Agua'],
      climate: ['Torre de Observación del Tiempo', 'Pista de Temperaturas', 'Puesto de Lectura de Nubes', 'Punto de Dirección del Viento', 'Estación de Microclima', 'Laboratorio del Ángulo Solar', 'Punto de Estudio de Sombras'],
      soil: ['Estación de Muestras de Suelo', 'Punto de Rocas y Minerales', 'Conteo de Lombrices', 'Evidencia de Erosión', 'Rincón de Compostaje', 'Laboratorio de Capas del Suelo', 'Mirador Geológico'],
      trees: ['Lector de Anillos de Árboles', 'Punto de Estudio del Dosel', 'Estación de Calcos de Corteza', 'Laboratorio de Identificación de Hojas', 'Control de Salud del Árbol', 'Guardián del Bosque Antiguo', 'Estación de Semillas y Frutos'],
      wildlife: ['Puesto de Escucha de Aves', 'Estación de Huellas de Animales', 'Buscador de Nidos y Madrigueras', 'Laboratorio de Plumas y Pelaje', 'Punto de Cámara de Fauna', 'Estación de Cadena Alimentaria', 'Vigía de Migración'],
      pollution: ['Punto de Auditoría de Basura', 'Control de Calidad del Aire', 'Estación de Nivel de Ruido', 'Patrulla de Plásticos', 'Estación de Reciclaje', 'Reto de Limpieza', 'Laboratorio de Clasificación de Residuos'],
      heritage: ['Punto de Historia del Patrimonio', 'Hito Cultural', 'Estación del Sendero Histórico', 'Rincón de la Memoria Comunitaria', 'Vigía de la Arquitectura', 'Laboratorio de Historia Viva', 'Parada del Sendero de Tradiciones'],
      energy: ['Control de Punto Solar', 'Punto de Auditoría Energética', 'Rastreador de Recursos', 'Estación de Huella de Carbono', 'Descubrimiento Renovable', 'Reto de Conservación', 'Laboratorio de Energía Verde'],
      food: ['Estación de Plantas Comestibles', 'Inspección del Jardín', 'Enlace Polinizador y Alimento', 'Laboratorio de Compostaje', 'Sendero del Campo a la Mesa', 'Banco de Semillas', 'Reto de Cultivo']
    },
    bg: {
      biodiversity: ['Точка за изследване на насекоми', 'Патрул на опрашители', 'Гореща точка за местообитания', 'Наблюдател на видове', 'Ценз на биоразнообразието', 'Сафари за буболечки', 'Изследовател на екосистемата'],
      water: ['Точка за изследване на потоци', 'Лаборатория за качество на водата', 'Станция за измерване на валежите', 'Патрул на локвите', 'Проверка на водния живот', 'Детектив на оттока', 'Наблюдение на водния цикъл'],
      climate: ['Кула за наблюдение на времето', 'Пътека на температурите', 'Пост за четене на облаци', 'Точка за посока на вятъра', 'Станция за микроклимат', 'Лаборатория за ъгъл на слънцето', 'Точка за изследване на сенки'],
      soil: ['Станция за почвени проби', 'Точка за скали и минерали', 'Преброяване на червеи', 'Доказателства за ерозия', 'Кът за компостиране', 'Лаборатория за почвени слоеве', 'Геоложка гледна точка'],
      trees: ['Четец на годишни пръстени', 'Точка за изследване на короните', 'Станция за отпечатъци на кора', 'Лаборатория за определяне на листа', 'Проверка на здравето на дърветата', 'Пазител на старите гори', 'Станция за семена и плодове'],
      wildlife: ['Пост за слушане на птици', 'Станция за следи на животни', 'Търсач на гнезда и дупки', 'Лаборатория за пера и козина', 'Точка за камера за дивата природа', 'Станция за хранителна верига', 'Наблюдение на миграцията'],
      pollution: ['Точка за одит на отпадъци', 'Проверка на качеството на въздуха', 'Станция за ниво на шума', 'Патрул за пластмаса', 'Станция за рециклиране', 'Предизвикателство за почистване', 'Лаборатория за класификация на отпадъци'],
      heritage: ['Точка за разказ за наследството', 'Културна забележителност', 'Станция на историческата пътека', 'Кът на общностната памет', 'Наблюдение на архитектурата', 'Лаборатория за жива история', 'Спирка на пътеката на традициите'],
      energy: ['Проверка на слънчева точка', 'Точка за енергиен одит', 'Следене на ресурси', 'Станция за въглероден отпечатък', 'Откриване на възобновяеми източници', 'Предизвикателство за опазване', 'Лаборатория за зелена енергия'],
      food: ['Станция за ядливи растения', 'Инспекция на градината', 'Връзка опрашител и храна', 'Лаборатория за компостиране', 'Пътека от полето до масата', 'Банка за семена', 'Предизвикателство за отглеждане']
    }
  },

  // Task templates per activity type (English)
  taskTemplates: {
    Count: [
      'Count the number of {subject} you can find within 5 metres of this marker.',
      'How many different species of {subject} can you identify here?',
      'Tally the {subject} visible from this spot in 2 minutes.'
    ],
    Observe: [
      'Spend 2 minutes observing the {subject} here. Note three things you notice.',
      'Look carefully at the {subject}. What patterns can you see?',
      'Observe the {subject} from different angles. Draw or describe what changes.'
    ],
    Sketch: [
      'Make a detailed sketch of the {subject} you find at this station.',
      'Draw a map of this area showing where {subject} are located.',
      'Create a labelled diagram of the {subject} you see here.'
    ],
    Compare: [
      'Compare two examples of {subject} at this station. What is similar and different?',
      'How does the {subject} here differ from the one at the previous station?',
      'Find two contrasting examples of {subject} and explain why they differ.'
    ],
    Write: [
      'Write a short paragraph explaining why {subject} are important in this ecosystem.',
      'Create a fact file about the {subject} you find here.',
      'Write three questions you would ask a scientist about {subject}.'
    ],
    Measure: [
      'Measure the {subject} using the tools provided. Record your data.',
      'Estimate, then measure the actual size of the {subject}.',
      'Take measurements of three examples of {subject} and calculate the average.'
    ],
    Collect: [
      'Carefully collect a sample of {subject} (only fallen/loose items). Label it.',
      'Gather three different examples of {subject} to compare later.',
      'Create a mini collection of {subject} from this area. Photograph each item.'
    ],
    Listen: [
      'Stand quietly for 2 minutes. How many different {subject} sounds can you hear?',
      'Close your eyes and listen. Describe the {subject} sounds around you.',
      'Record the {subject} sounds you hear and try to identify each one.'
    ],
    Photograph: [
      'Take three photographs of {subject} from different distances.',
      'Photograph the best example of {subject} you can find here.',
      'Create a photo series showing different stages of {subject}.'
    ],
    Discuss: [
      'Discuss as a group: Why are {subject} important for this park?',
      'Have a 3-minute discussion: What would happen if {subject} disappeared?',
      'Share your ideas about how to protect {subject} in this area.'
    ]
  },

  // Task templates in Spanish
  taskTemplatesI18n: {
    es: {
      Contar: [
        'Cuenta la cantidad de {subject} que puedes encontrar en un radio de 5 metros de este punto.',
        '¿Cuántas especies diferentes de {subject} puedes identificar aquí?',
        'Haz un recuento de los {subject} visibles desde este punto en 2 minutos.'
      ],
      Observar: [
        'Dedica 2 minutos a observar los {subject} aquí. Anota tres cosas que notes.',
        'Mira con atención los {subject}. ¿Qué patrones puedes ver?',
        'Observa los {subject} desde diferentes ángulos. Dibuja o describe qué cambia.'
      ],
      Dibujar: [
        'Haz un dibujo detallado de los {subject} que encuentres en esta estación.',
        'Dibuja un mapa de esta zona mostrando dónde se encuentran los {subject}.',
        'Crea un diagrama etiquetado de los {subject} que ves aquí.'
      ],
      Comparar: [
        'Compara dos ejemplos de {subject} en esta estación. ¿Qué es similar y qué es diferente?',
        '¿En qué se diferencian los {subject} de aquí con los de la estación anterior?',
        'Encuentra dos ejemplos contrastantes de {subject} y explica por qué difieren.'
      ],
      Escribir: [
        'Escribe un párrafo corto explicando por qué los {subject} son importantes en este ecosistema.',
        'Crea una ficha informativa sobre los {subject} que encuentres aquí.',
        'Escribe tres preguntas que le harías a un científico sobre los {subject}.'
      ],
      Medir: [
        'Mide los {subject} usando las herramientas proporcionadas. Registra tus datos.',
        'Estima y luego mide el tamaño real de los {subject}.',
        'Toma medidas de tres ejemplos de {subject} y calcula el promedio.'
      ],
      Recolectar: [
        'Recoge con cuidado una muestra de {subject} (solo elementos caídos o sueltos). Etiquétala.',
        'Reúne tres ejemplos diferentes de {subject} para compararlos después.',
        'Crea una mini colección de {subject} de esta zona. Fotografía cada elemento.'
      ],
      Escuchar: [
        'Quédate en silencio durante 2 minutos. ¿Cuántos sonidos diferentes de {subject} puedes oír?',
        'Cierra los ojos y escucha. Describe los sonidos de {subject} a tu alrededor.',
        'Graba los sonidos de {subject} que escuches e intenta identificar cada uno.'
      ],
      Fotografiar: [
        'Toma tres fotografías de {subject} desde diferentes distancias.',
        'Fotografía el mejor ejemplo de {subject} que puedas encontrar aquí.',
        'Crea una serie de fotos mostrando diferentes etapas de {subject}.'
      ],
      Discutir: [
        'Discutid en grupo: ¿Por qué son importantes los {subject} para este parque?',
        'Mantened una discusión de 3 minutos: ¿Qué pasaría si los {subject} desaparecieran?',
        'Compartid vuestras ideas sobre cómo proteger los {subject} en esta zona.'
      ]
    },
    bg: {
      Преброй: [
        'Преброй колко {subject} можеш да намериш в радиус от 5 метра от тази точка.',
        'Колко различни вида {subject} можеш да разпознаеш тук?',
        'Направи списък на видимите {subject} от тази точка за 2 минути.'
      ],
      Наблюдавай: [
        'Прекарай 2 минути в наблюдение на {subject} тук. Запиши три неща, които забелязваш.',
        'Погледни внимателно {subject}. Какви модели виждаш?',
        'Наблюдавай {subject} от различни ъгли. Нарисувай или опиши какво се променя.'
      ],
      Скицирай: [
        'Направи подробна скица на {subject}, които намираш на тази станция.',
        'Нарисувай карта на тази зона, показваща къде се намират {subject}.',
        'Създай етикетирана диаграма на {subject}, които виждаш тук.'
      ],
      Сравни: [
        'Сравни два примера за {subject} на тази станция. Какво е сходно и какво е различно?',
        'По какво се различават {subject} тук от тези на предишната станция?',
        'Намери два контрастни примера за {subject} и обясни защо се различават.'
      ],
      Напиши: [
        'Напиши кратък параграф, обясняващ защо {subject} са важни за тази екосистема.',
        'Създай информационен лист за {subject}, които намираш тук.',
        'Напиши три въпроса, които би задал на учен относно {subject}.'
      ],
      Измери: [
        'Измери {subject} с предоставените инструменти. Запиши данните си.',
        'Оцени, а след това измери действителния размер на {subject}.',
        'Вземи измервания на три примера за {subject} и изчисли средното.'
      ],
      Събери: [
        'Внимателно събери проба от {subject} (само паднали/свободни предмети). Етикетирай я.',
        'Събери три различни примера за {subject}, за да ги сравниш по-късно.',
        'Създай мини колекция от {subject} от тази зона. Снимай всеки предмет.'
      ],
      Слушай: [
        'Стой тихо 2 минути. Колко различни звука на {subject} можеш да чуеш?',
        'Затвори очи и слушай. Опиши звуците на {subject} около теб.',
        'Запиши звуците на {subject}, които чуваш, и се опитай да идентифицираш всеки.'
      ],
      Снимай: [
        'Направи три снимки на {subject} от различни разстояния.',
        'Снимай най-добрия пример за {subject}, който можеш да намериш тук.',
        'Създай фото серия, показваща различни етапи на {subject}.'
      ],
      Обсъди: [
        'Обсъдете в групата: Защо {subject} са важни за този парк?',
        'Проведете 3-минутна дискусия: Какво би станало, ако {subject} изчезнат?',
        'Споделете идеите си за това как да защитим {subject} в тази зона.'
      ]
    }
  },

  // Subjects per theme (English)
  subjects: {
    biodiversity: ['wildflowers', 'insects', 'plant species', 'organisms', 'lichen', 'fungi', 'mosses'],
    water: ['water features', 'aquatic plants', 'drainage patterns', 'puddle life', 'streams', 'water sources'],
    climate: ['weather patterns', 'temperature variations', 'wind patterns', 'cloud formations', 'shadows', 'sun exposure'],
    soil: ['soil types', 'rocks', 'earthworms', 'leaf litter', 'soil layers', 'mineral deposits'],
    trees: ['tree species', 'leaves', 'bark patterns', 'tree rings', 'seeds', 'branches', 'root systems'],
    wildlife: ['birds', 'animal tracks', 'nests', 'habitats', 'feeding signs', 'wildlife corridors'],
    pollution: ['litter items', 'waste types', 'pollution signs', 'recyclable materials', 'plastic waste'],
    heritage: ['historical features', 'architectural elements', 'cultural markers', 'old structures', 'landmarks'],
    energy: ['energy sources', 'solar exposure', 'natural resources', 'renewable features', 'conservation signs'],
    food: ['edible plants', 'pollinators', 'garden plants', 'food-related features', 'growing conditions']
  },

  // Subjects translations
  subjectsI18n: {
    es: {
      biodiversity: ['flores silvestres', 'insectos', 'especies de plantas', 'organismos', 'líquenes', 'hongos', 'musgos'],
      water: ['elementos acuáticos', 'plantas acuáticas', 'patrones de drenaje', 'vida en charcos', 'arroyos', 'fuentes de agua'],
      climate: ['patrones meteorológicos', 'variaciones de temperatura', 'patrones de viento', 'formaciones de nubes', 'sombras', 'exposición solar'],
      soil: ['tipos de suelo', 'rocas', 'lombrices', 'hojarasca', 'capas de suelo', 'depósitos minerales'],
      trees: ['especies de árboles', 'hojas', 'patrones de corteza', 'anillos de árboles', 'semillas', 'ramas', 'sistemas de raíces'],
      wildlife: ['aves', 'huellas de animales', 'nidos', 'hábitats', 'señales de alimentación', 'corredores de fauna'],
      pollution: ['elementos de basura', 'tipos de residuos', 'señales de contaminación', 'materiales reciclables', 'residuos plásticos'],
      heritage: ['elementos históricos', 'elementos arquitectónicos', 'marcadores culturales', 'estructuras antiguas', 'monumentos'],
      energy: ['fuentes de energía', 'exposición solar', 'recursos naturales', 'elementos renovables', 'señales de conservación'],
      food: ['plantas comestibles', 'polinizadores', 'plantas de jardín', 'elementos alimentarios', 'condiciones de cultivo']
    },
    bg: {
      biodiversity: ['диви цветя', 'насекоми', 'видове растения', 'организми', 'лишеи', 'гъби', 'мъхове'],
      water: ['водни елементи', 'водни растения', 'модели на оттичане', 'живот в локвите', 'потоци', 'водни източници'],
      climate: ['метеорологични модели', 'температурни вариации', 'ветрови модели', 'облачни формации', 'сенки', 'слънчево изложение'],
      soil: ['видове почва', 'скали', 'земни червеи', 'листна постилка', 'почвени слоеве', 'минерални отлагания'],
      trees: ['видове дървета', 'листа', 'модели на кората', 'годишни пръстени', 'семена', 'клони', 'коренови системи'],
      wildlife: ['птици', 'следи от животни', 'гнезда', 'местообитания', 'признаци на хранене', 'коридори за дивата природа'],
      pollution: ['елементи на боклука', 'видове отпадъци', 'признаци на замърсяване', 'рециклируеми материали', 'пластмасови отпадъци'],
      heritage: ['исторически елементи', 'архитектурни елементи', 'културни маркери', 'стари структури', 'забележителности'],
      energy: ['енергийни източници', 'слънчево изложение', 'природни ресурси', 'възобновяеми елементи', 'знаци за опазване'],
      food: ['ядливи растения', 'опрашители', 'градински растения', 'хранителни елементи', 'условия за отглеждане']
    }
  },

  // UI strings for the generated output
  uiStrings: {
    en: {
      station: 'Station', startingPoint: 'Starting point', fromPrevious: 'from previous station',
      duration: 'Duration', stations: 'Stations', pace: 'Pace', tone: 'Tone',
      themes: 'Themes', tip: 'Tip', safetyReminders: 'Safety Reminders',
      generatedBy: 'Generated by ParkConnect Treasure Hunt Builder',
      fieldNotes: 'Field Notes', organisation: 'Organisation', contact: 'Contact',
      additionalNotes: 'Additional notes', review: 'Review',
      paceQuick: 'Quick', paceModerate: 'Moderate', paceLeisurely: 'Leisurely',
      tonePlayful: 'Playful', toneEducational: 'Educational', toneAcademic: 'Academic'
    },
    es: {
      station: 'Estación', startingPoint: 'Punto de partida', fromPrevious: 'desde la estación anterior',
      duration: 'Duración', stations: 'Estaciones', pace: 'Ritmo', tone: 'Tono',
      themes: 'Temas', tip: 'Consejo', safetyReminders: 'Recordatorios de Seguridad',
      generatedBy: 'Generado por ParkConnect Constructor de Búsqueda del Tesoro',
      fieldNotes: 'Notas de Campo', organisation: 'Organización', contact: 'Contacto',
      additionalNotes: 'Notas adicionales', review: 'Revisión',
      paceQuick: 'Rápido', paceModerate: 'Moderado', paceLeisurely: 'Tranquilo',
      tonePlayful: 'Divertido', toneEducational: 'Educativo', toneAcademic: 'Académico'
    },
    bg: {
      station: 'Станция', startingPoint: 'Начална точка', fromPrevious: 'от предишната станция',
      duration: 'Продължителност', stations: 'Станции', pace: 'Темпо', tone: 'Тон',
      themes: 'Теми', tip: 'Съвет', safetyReminders: 'Напомняния за безопасност',
      generatedBy: 'Генерирано от ParkConnect Създател на Лов на Съкровища',
      fieldNotes: 'Полеви бележки', organisation: 'Организация', contact: 'Контакт',
      additionalNotes: 'Допълнителни бележки', review: 'Преглед',
      paceQuick: 'Бързо', paceModerate: 'Умерено', paceLeisurely: 'Спокойно',
      tonePlayful: 'Игриво', toneEducational: 'Образователно', toneAcademic: 'Академично'
    },
    fr: {
      station: 'Station', startingPoint: 'Point de départ', fromPrevious: 'depuis la station précédente',
      duration: 'Durée', stations: 'Stations', pace: 'Rythme', tone: 'Ton',
      themes: 'Thèmes', tip: 'Conseil', safetyReminders: 'Rappels de Sécurité',
      generatedBy: 'Généré par ParkConnect Créateur de Chasse au Trésor',
      fieldNotes: 'Notes de Terrain', organisation: 'Organisation', contact: 'Contact',
      additionalNotes: 'Notes supplémentaires', review: 'Révision',
      paceQuick: 'Rapide', paceModerate: 'Modéré', paceLeisurely: 'Tranquille',
      tonePlayful: 'Ludique', toneEducational: 'Éducatif', toneAcademic: 'Académique'
    },
    de: {
      station: 'Station', startingPoint: 'Startpunkt', fromPrevious: 'von der vorherigen Station',
      duration: 'Dauer', stations: 'Stationen', pace: 'Tempo', tone: 'Stil',
      themes: 'Themen', tip: 'Tipp', safetyReminders: 'Sicherheitshinweise',
      generatedBy: 'Erstellt mit ParkConnect Schatzsuche-Baukasten',
      fieldNotes: 'Feldnotizen', organisation: 'Organisation', contact: 'Kontakt',
      additionalNotes: 'Zusätzliche Hinweise', review: 'Überprüfung',
      paceQuick: 'Schnell', paceModerate: 'Mittel', paceLeisurely: 'Gemütlich',
      tonePlayful: 'Spielerisch', toneEducational: 'Lehrreich', toneAcademic: 'Akademisch'
    },
    it: {
      station: 'Stazione', startingPoint: 'Punto di partenza', fromPrevious: 'dalla stazione precedente',
      duration: 'Durata', stations: 'Stazioni', pace: 'Ritmo', tone: 'Tono',
      themes: 'Temi', tip: 'Suggerimento', safetyReminders: 'Promemoria di Sicurezza',
      generatedBy: 'Generato da ParkConnect Creatore di Caccia al Tesoro',
      fieldNotes: 'Note sul Campo', organisation: 'Organizzazione', contact: 'Contatto',
      additionalNotes: 'Note aggiuntive', review: 'Revisione',
      paceQuick: 'Veloce', paceModerate: 'Moderato', paceLeisurely: 'Tranquillo',
      tonePlayful: 'Giocoso', toneEducational: 'Educativo', toneAcademic: 'Accademico'
    },
    mk: {
      station: 'Станица', startingPoint: 'Почетна точка', fromPrevious: 'од претходната станица',
      duration: 'Времетраење', stations: 'Станици', pace: 'Темпо', tone: 'Тон',
      themes: 'Теми', tip: 'Совет', safetyReminders: 'Потсетници за безбедност',
      generatedBy: 'Генерирано со ParkConnect Креатор на Лов на Богатство',
      fieldNotes: 'Теренски белешки', organisation: 'Организација', contact: 'Контакт',
      additionalNotes: 'Дополнителни белешки', review: 'Преглед',
      paceQuick: 'Брзо', paceModerate: 'Умерено', paceLeisurely: 'Лежерно',
      tonePlayful: 'Игриво', toneEducational: 'Образовно', toneAcademic: 'Академско'
    }
  },

  // Tips translations
  tipsI18n: {
    es: {
      biodiversity: 'Recordad a los estudiantes observar sin molestar a la fauna.',
      water: 'Asegurad la supervisión cerca de cualquier elemento acuático.',
      climate: 'Mejor hacerlo en un día parcialmente nublado para variación meteorológica.',
      soil: 'Llevad gel desinfectante para después de manipular muestras de suelo.',
      trees: 'Buscad elementos caídos en el suelo en lugar de arrancarlos de los árboles.',
      wildlife: 'Mantened silencio y paciencia – la fauna recompensa a los que esperan.',
      pollution: 'Proporcionad guantes si los estudiantes van a manipular basura.',
      heritage: 'Fomentad la observación respetuosa de los elementos históricos.',
      energy: 'Comparad zonas de sombra con zonas soleadas para ver diferencias de temperatura.',
      food: 'Nunca comáis nada a menos que una persona cualificada confirme que es seguro.'
    },
    bg: {
      biodiversity: 'Напомнете на учениците да наблюдават, без да безпокоят дивата природа.',
      water: 'Осигурете надзор близо до водни елементи.',
      climate: 'Най-добре се прави в частично облачен ден за разнообразие на времето.',
      soil: 'Носете дезинфектант за ръце за след работа с почвени проби.',
      trees: 'Търсете паднали предмети на земята, вместо да ги откъсвате от дърветата.',
      wildlife: 'Бъдете тихи и търпеливи – дивата природа възнаграждава тези, които чакат.',
      pollution: 'Осигурете ръкавици, ако учениците ще боравят с боклук.',
      heritage: 'Насърчавайте уважително наблюдение на историческите елементи.',
      energy: 'Сравнете засенчени и слънчеви зони за разлики в температурата.',
      food: 'Никога не яжте нищо, освен ако квалифицирано лице не потвърди, че е безопасно.'
    }
  },

  /**
   * Get localized string
   */
  getStr(lang, key) {
    const strings = this.uiStrings[lang] || this.uiStrings['en'];
    return strings[key] || this.uiStrings['en'][key] || key;
  },

  /**
   * Get localized activity type
   */
  getActivityType(lang, enType) {
    if (lang === 'en' || !this.activityTypesI18n[lang]) return enType;
    const idx = this.activityTypes.indexOf(enType);
    return idx >= 0 ? this.activityTypesI18n[lang][idx] : enType;
  },

  /**
   * Get localized theme label
   */
  getThemeLabel(lang, themeKey) {
    if (lang === 'en' || !this.themesI18n[lang]) return this.themes[themeKey].label;
    return this.themesI18n[lang][themeKey] || this.themes[themeKey].label;
  },

  /**
   * Generate a complete treasure hunt
   */
  generate(config) {
    const {
      name = 'My Treasure Hunt',
      park = null,
      useCase = 'school',
      themes: selectedThemes = ['biodiversity', 'trees'],
      ageGroup = '8-12',
      groupSize = '15-25',
      duration = 60,
      difficulty = 'medium',
      numStations = 6,
      language = 'en',
      organisation = '',
      contactEmail = '',
      notes = ''
    } = config;

    const lang = language || 'en';
    const stations = this.generateStations(numStations, selectedThemes, difficulty, ageGroup, lang);
    const tone = difficulty === 'easy' ? this.getStr(lang, 'tonePlayful') : difficulty === 'hard' ? this.getStr(lang, 'toneAcademic') : this.getStr(lang, 'toneEducational');
    const pace = duration <= 45 ? this.getStr(lang, 'paceQuick') : duration <= 90 ? this.getStr(lang, 'paceModerate') : this.getStr(lang, 'paceLeisurely');

    return {
      name,
      park: park ? PARKS.find(p => p.id === park) : null,
      useCase,
      themes: selectedThemes.map(t => ({
        ...this.themes[t],
        label: this.getThemeLabel(lang, t)
      })),
      ageGroup,
      groupSize,
      duration: `${duration} min`,
      difficulty,
      numStations,
      tone,
      pace,
      stations,
      language: lang,
      organisation,
      contactEmail,
      notes,
      generatedAt: new Date().toISOString()
    };
  },

  /**
   * Generate stations for the hunt
   */
  generateStations(count, selectedThemes, difficulty, ageGroup, lang = 'en') {
    const stations = [];
    const usedNames = new Set();

    for (let i = 0; i < count; i++) {
      const themeKey = selectedThemes[i % selectedThemes.length];
      const theme = this.themes[themeKey];

      // Pick station name in correct language
      const names = (lang !== 'en' && this.stationNamesI18n[lang] && this.stationNamesI18n[lang][themeKey])
        ? this.stationNamesI18n[lang][themeKey]
        : this.stationNames[themeKey];

      let stationName;
      do {
        stationName = names[Math.floor(Math.random() * names.length)];
      } while (usedNames.has(stationName) && usedNames.size < names.length);
      usedNames.add(stationName);

      // Pick activity types in English first (as keys), then translate
      const enActTypes = [...this.activityTypes].sort(() => Math.random() - 0.5).slice(0, 2 + (difficulty === 'hard' ? 1 : 0));

      // Pick subject in correct language
      const subjectsPool = (lang !== 'en' && this.subjectsI18n[lang] && this.subjectsI18n[lang][themeKey])
        ? this.subjectsI18n[lang][themeKey]
        : this.subjects[themeKey];
      const subject = subjectsPool[Math.floor(Math.random() * subjectsPool.length)];

      // Generate tasks in correct language
      const tasks = enActTypes.map(enType => {
        const localType = this.getActivityType(lang, enType);
        // Get templates: try localized first
        const templates = (lang !== 'en' && this.taskTemplatesI18n[lang] && this.taskTemplatesI18n[lang][localType])
          ? this.taskTemplatesI18n[lang][localType]
          : this.taskTemplates[enType];
        const template = templates[Math.floor(Math.random() * templates.length)];
        return { type: localType, task: template.replace(/{subject}/g, subject) };
      });

      // Distance from previous
      const distance = i === 0 ? 0 : Math.round((Math.random() * 150 + 30));

      // Tip in correct language
      const tip = (lang !== 'en' && this.tipsI18n[lang] && this.tipsI18n[lang][themeKey])
        ? this.tipsI18n[lang][themeKey]
        : this.getStationTip(themeKey, ageGroup);

      stations.push({
        number: i + 1,
        name: stationName,
        theme: this.getThemeLabel(lang, themeKey),
        themeIcon: theme.icon,
        activityTypes: enActTypes.map(t => this.getActivityType(lang, t)),
        tasks,
        distance,
        timeEstimate: difficulty === 'easy' ? '5-7 min' : difficulty === 'hard' ? '10-15 min' : '8-12 min',
        tips: tip
      });
    }
    return stations;
  },

  getStationTip(themeKey, ageGroup) {
    const tips = {
      biodiversity: 'Remind students to observe without disturbing wildlife.',
      water: 'Ensure supervision near any water features.',
      climate: 'Best done on a partly cloudy day for weather variation.',
      soil: 'Bring hand sanitiser for after handling soil samples.',
      trees: 'Look for fallen items on the ground rather than picking from trees.',
      wildlife: 'Stay quiet and patient – wildlife rewards those who wait.',
      pollution: 'Provide gloves if students will handle litter.',
      heritage: 'Encourage respectful observation of historical features.',
      energy: 'Compare shaded vs sunlit areas for temperature differences.',
      food: 'Never eat anything unless a qualified person confirms it is safe.'
    };
    return tips[themeKey] || '';
  },

  /**
   * Generate PDF content
   */
  async downloadPDF(hunt) {
    const content = this.buildPrintContent(hunt);
    const printWindow = window.open('', '_blank');
    printWindow.document.write(content);
    printWindow.document.close();
    printWindow.onload = () => { printWindow.print(); };
  },

  /**
   * Generate Word-compatible content
   */
  async downloadWord(hunt) {
    const content = this.buildWordContent(hunt);
    const blob = new Blob([content], { type: 'application/vnd.ms-word;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${hunt.name.replace(/[^a-z0-9]/gi, '_')}_treasure_hunt.doc`;
    a.click();
    URL.revokeObjectURL(url);
  },

  buildPrintContent(hunt) {
    const lang = hunt.language || 'en';
    const s = (key) => this.getStr(lang, key);
    const parkName = hunt.park ? hunt.park.name : 'Custom Location';
    const themesList = hunt.themes.map(t => `${t.icon} ${t.label}`).join(' · ');
    return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${hunt.name}</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:'Segoe UI',system-ui,sans-serif;color:#1a1a1a;padding:40px;line-height:1.6}
.header{text-align:center;margin-bottom:32px;padding-bottom:20px;border-bottom:3px solid #2E6047}
h1{font-size:28px;color:#2E6047;margin-bottom:4px}
.subtitle{color:#666;font-size:14px}
.meta{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:20px 0;padding:16px;background:#f5f5f5;border-radius:8px}
.meta-item{text-align:center}.meta-label{font-size:11px;color:#999;text-transform:uppercase}.meta-value{font-weight:600;font-size:14px}
.themes{margin:12px 0;font-size:14px;color:#2E6047}
.station{page-break-inside:avoid;border:1px solid #ddd;border-radius:8px;padding:20px;margin:16px 0}
.station-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}
.station-num{background:#2E6047;color:white;padding:2px 10px;border-radius:12px;font-size:12px}
.station h3{font-size:16px;color:#2E6047;margin-bottom:4px}
.station-dist{font-size:12px;color:#999}
.task{background:#f9f9f9;padding:10px;border-radius:6px;margin:8px 0;font-size:13px}
.task-type{display:inline-block;background:#e8f5ee;color:#2E6047;padding:1px 8px;border-radius:10px;font-size:11px;font-weight:600;margin-right:6px}
.tip{font-size:12px;color:#888;font-style:italic;margin-top:8px}
.footer{text-align:center;margin-top:32px;padding-top:16px;border-top:2px solid #eee;font-size:11px;color:#999}
@media print{body{padding:20px}.station{break-inside:avoid}}
</style></head><body>
${hunt.park && hunt.park.images && hunt.park.images.length > 0 ? `<div style="text-align:center;margin-bottom:20px"><img src="${hunt.park.images[0]}" style="max-width:100%;height:200px;object-fit:cover;border-radius:12px" onerror="this.style.display='none'"></div>` : ''}
<div class="header"><h1>${hunt.name}</h1><p class="subtitle">📍 ${parkName}${hunt.park ? ` · ${hunt.park.city}, ${hunt.park.country}` : ''} · ${hunt.duration} · ${hunt.numStations} ${s('stations')}</p></div>
<div class="meta">
<div class="meta-item"><div class="meta-label">${s('duration')}</div><div class="meta-value">${hunt.duration}</div></div>
<div class="meta-item"><div class="meta-label">${s('stations')}</div><div class="meta-value">${hunt.numStations}</div></div>
<div class="meta-item"><div class="meta-label">${s('pace')}</div><div class="meta-value">${hunt.pace}</div></div>
<div class="meta-item"><div class="meta-label">${s('tone')}</div><div class="meta-value">${hunt.tone}</div></div>
</div>
<div class="themes"><strong>${s('themes')}:</strong> ${themesList}</div>
${hunt.stations.map(st => `
<div class="station">
<div class="station-head"><span class="station-num">${s('station')} ${st.number}</span><span>${st.activityTypes.map(t=>`<span class="task-type">${t}</span>`).join('')}</span></div>
<h3>${st.name}</h3>
${st.distance ? `<div class="station-dist">📍 ${st.distance}m ${s('fromPrevious')}</div>` : `<div class="station-dist">📍 ${s('startingPoint')}</div>`}
${st.tasks.map(t => `<div class="task"><span class="task-type">${t.type}</span> ${t.task}</div>`).join('')}
${st.tips ? `<div class="tip">💡 ${st.tips}</div>` : ''}
</div>`).join('')}
<div class="footer">${s('generatedBy')} · parkconnect.eu<br>CC BY-NC-SA 4.0 · Co-funded by the European Union</div>
</body></html>`;
  },

  buildWordContent(hunt) {
    const lang = hunt.language || 'en';
    const s = (key) => this.getStr(lang, key);
    const parkName = hunt.park ? hunt.park.name : 'Custom Location';
    const themesList = hunt.themes.map(t => `${t.icon} ${t.label}`).join(', ');
    return `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head><meta charset="utf-8"><title>${hunt.name}</title>
<style>body{font-family:'Calibri',sans-serif;color:#333;padding:20px;line-height:1.6}
h1{color:#2E6047;font-size:24pt;text-align:center;margin-bottom:4pt}
.subtitle{text-align:center;color:#666;font-size:11pt;margin-bottom:20pt}
table{width:100%;border-collapse:collapse;margin:12pt 0}
td{padding:6pt 10pt;border:1pt solid #ddd}
.station{margin:14pt 0;padding:12pt;border:1pt solid #ccc}
.station h3{color:#2E6047;font-size:14pt;margin:0 0 4pt}
.task{background:#f5f5f5;padding:6pt 10pt;margin:4pt 0;font-size:10pt}
.tip{color:#888;font-style:italic;font-size:9pt;margin-top:6pt}
.footer{text-align:center;margin-top:20pt;font-size:8pt;color:#999;border-top:1pt solid #eee;padding-top:10pt}
</style></head><body>
<div style="background:#2E6047;color:white;text-align:center;padding:20pt 10pt;margin:-20px -20px 20px;border-radius:0">
<h1 style="color:white;margin-bottom:4pt">${hunt.name}</h1>
<p style="color:#c8e6d4;font-size:12pt;margin:0">📍 ${parkName}${hunt.park ? ` · ${hunt.park.city}, ${hunt.park.country}` : ''}</p>
</div>
<table><tr><td><strong>${s('duration')}:</strong> ${hunt.duration}</td><td><strong>${s('stations')}:</strong> ${hunt.numStations}</td><td><strong>${s('pace')}:</strong> ${hunt.pace}</td><td><strong>${s('tone')}:</strong> ${hunt.tone}</td></tr>
<tr><td colspan="4"><strong>${s('themes')}:</strong> ${themesList}</td></tr>
${hunt.organisation ? `<tr><td colspan="2"><strong>${s('organisation')}:</strong> ${hunt.organisation}</td><td colspan="2"><strong>${s('contact')}:</strong> ${hunt.contactEmail}</td></tr>` : ''}
</table>
${hunt.stations.map(st => `
<div class="station">
<h3>${s('station')} ${st.number}: ${st.name}</h3>
<p><strong>${s('themes')}:</strong> ${st.theme} · <strong>${st.activityTypes.join(', ')}</strong> · ${st.timeEstimate}${st.distance ? ` · ${st.distance}m ${s('fromPrevious')}` : ` · ${s('startingPoint')}`}</p>
${st.tasks.map(t => `<div class="task"><strong>${t.type}:</strong> ${t.task}</div>`).join('')}
${st.tips ? `<p class="tip">${s('tip')}: ${st.tips}</p>` : ''}
</div>`).join('')}
${hunt.notes ? `<p><strong>${s('additionalNotes')}:</strong> ${hunt.notes}</p>` : ''}
<div class="footer">${s('generatedBy')} · parkconnect.eu<br>CC BY-NC-SA 4.0 · Co-funded by the European Union</div>
</body></html>`;
  }
};
