// Наши работы: чтобы добавить фото, положите его в img/portfolio (w36.webp, а уменьшенную квадратную копию в img/portfolio/s/w36.webp) и добавьте блок в список WORKS.
// Разделы названы по виду мебели, а не по комнате. id: номер фото. Тексты на трёх языках: ru, en, hy: [название, описание].
const L = (o) => o[LANG] || o.ru;

const WORK_CATS = [
  ['all', { ru: 'Все', en: 'All', hy: 'Բոլորը' }],
  ['kitchen', { ru: 'Кухонные гарнитуры', en: 'Kitchen sets', hy: 'Խոհանոցային հավաքածուներ' }],
  ['wardrobe', { ru: 'Шкафы', en: 'Wardrobes', hy: 'Պահարաններ' }],
  ['shelving', { ru: 'Стеллажи', en: 'Shelving units', hy: 'Դարակաշարեր' }],
  ['tv', { ru: 'Тумбы под телевизор', en: 'TV units', hy: 'Հեռուստացույցի տակդիրներ' }],
  ['bedside', { ru: 'Прикроватные тумбы и столики', en: 'Bedside and dressing tables', hy: 'Մահճակալի տումբաներ և զարդասեղաններ' }],
  ['chest', { ru: 'Комоды и консоли', en: 'Chests and consoles', hy: 'Կոմոդներ և կոնսոլներ' }],
  ['vanity', { ru: 'Тумбы под умывальник', en: 'Vanity units', hy: 'Լվացարանի տակդիրներ' }],
  ['desk', { ru: 'Столы и стойки', en: 'Desks and counters', hy: 'Սեղաններ և վաճառասեղաններ' }],
  ['stairs', { ru: 'Мебель под лестницей', en: 'Under-stairs furniture', hy: 'Կահույք աստիճանների տակ' }],
];

// Подробности и «характеристики» по виду мебели (окно просмотра). Значения от 1 до 5.
const WORK_STATS = [
  { ru: 'Удобство', en: 'Comfort', hy: 'Հարմարավետություն' },
  { ru: 'Экономия места', en: 'Space saving', hy: 'Տարածքի խնայողություն' },
  { ru: 'Стиль', en: 'Style', hy: 'Ոճ' },
  { ru: 'Прочность', en: 'Durability', hy: 'Ամրություն' },
];
const WORK_INFO = {
  kitchen: { stats: [5, 3, 5, 4],
    ru: 'Делаем по вашим размерам: фасады из МДФ или массива, столешница, фурнитура с плавным закрыванием, подсветка рабочей зоны. Срок изготовления обычно от четырёх до шести недель.',
    en: 'Made to your measurements: MDF or solid-wood fronts, a worktop, soft-close fittings and lighting over the work area. Production usually takes four to six weeks.',
    hy: 'Պատրաստում ենք ձեր չափերով՝ MDF կամ զանգվածային փայտից ճակատներ, մակերես, հանգիստ փակվող հարմարանքներ և աշխատանքային գոտու լուսավորություն։ Պատրաստման ժամկետը սովորաբար չորսից վեց շաբաթ է։' },
  wardrobe: { stats: [5, 5, 4, 4],
    ru: 'Шкаф встаёт точно в нишу или по стене до потолка, без щелей. Внутри продумываем штанги, полки и ящики под ваши вещи. Фасады распашные или купе, ручки и отделку подбираем под интерьер.',
    en: 'The wardrobe fits the niche or runs wall to ceiling with no gaps. Inside we plan rails, shelves and drawers around your belongings. Hinged or sliding doors, with handles and finish to match the interior.',
    hy: 'Պահարանը ճշգրիտ տեղավորվում է խորշի մեջ կամ պատի երկայնքով՝ առաստաղից առաստաղ, առանց բացթողումների։ Ներսում մտածում ենք ձեր իրերի համար ձողերը, դարակները և արկղերը։ Դռները՝ բացվող կամ սահող, բռնակներն ու հարդարանքը՝ ինտերիերին համապատասխան։' },
  shelving: { stats: [4, 4, 5, 4],
    ru: 'Открытые полки из массива или шпона, при желании с подсветкой каждой секции. Нагрузку на полки рассчитываем заранее, поэтому они не прогибаются под книгами и декором.',
    en: 'Open shelves in solid wood or veneer, with lighting for each section if you like. We calculate the shelf load in advance, so they do not sag under books and decor.',
    hy: 'Բաց դարակներ զանգվածային փայտից կամ շպոնից, ցանկության դեպքում՝ յուրաքանչյուր հատվածի լուսավորությամբ։ Դարակների բեռը հաշվարկում ենք նախօրոք, ուստի դրանք չեն ճկվում գրքերի և դեկորի տակ։' },
  tv: { stats: [4, 3, 5, 4],
    ru: 'Тумба или стена под телевизор с местом для техники и скрытой прокладкой кабелей. Вентиляционные отверстия делаем незаметными, чтобы приставки и усилитель не перегревались.',
    en: 'A unit or wall for the TV with room for equipment and hidden cable routing. Ventilation openings are discreet, so consoles and amplifiers do not overheat.',
    hy: 'Հեռուստացույցի տակդիր կամ պատ՝ տեխնիկայի համար տեղով և թաքնված մալուխներով։ Օդափոխության անցքերը դարձնում ենք աննկատ, որպեսզի սարքերը չգերտաքանան։' },
  bedside: { stats: [4, 3, 4, 3],
    ru: 'Тумба или столик у кровати под высоту вашего матраса. Ящики на доводчиках закрываются тихо, ручки выбираем удобные для ночного пользования.',
    en: 'A bedside unit matched to the height of your mattress. Soft-close drawers shut quietly, and the handles are easy to find in the dark.',
    hy: 'Մահճակալի կողքի տումբա կամ սեղանիկ՝ ձեր ներքնակի բարձրությանը համապատասխան։ Հանգիստ փակվող դարակները փակվում են անաղմուկ, բռնակները՝ հարմար գիշերային օգտագործման համար։' },
  chest: { stats: [4, 4, 5, 4],
    ru: 'Комод или консоль с вместительными ящиками на полном выдвижении. Корпус из массива или плиты высокого класса, фасады можно сделать гладкими, рифлёными или с фрезеровкой.',
    en: 'A chest or console with roomy full-extension drawers. The carcass is solid wood or high-grade board, and the fronts can be smooth, fluted or milled.',
    hy: 'Կոմոդ կամ կոնսոլ՝ ընդարձակ, լրիվ հանվող դարակներով։ Կորպուսը՝ զանգվածային փայտից կամ բարձր դասի սալիկից, ճակատները՝ հարթ, ակոսավոր կամ ֆրեզերված։' },
  vanity: { stats: [4, 4, 3, 4],
    ru: 'Тумба под умывальник с влагостойким покрытием и защитой торцов от воды. Продумываем вывод труб и сифона, ящики делаем с вырезом под коммуникации.',
    en: 'A vanity unit with a moisture-resistant finish and sealed edges. We plan the pipe and trap outlets, and cut the drawers around the plumbing.',
    hy: 'Լվացարանի տակդիր խոնավակայուն ծածկույթով և ջրից պաշտպանված ծայրերով։ Մտածում ենք խողովակների և սիֆոնի դուրսբերումը, դարակներում անում ենք կտրվածք կոմունիկացիաների համար։' },
  desk: { stats: [5, 3, 4, 5],
    ru: 'Стол или стойка с износостойкой столешницей, рассчитанной на ежедневную нагрузку. Размер, высоту и места под технику подбираем под ваше рабочее место.',
    en: 'A desk or counter with a hard-wearing top built for daily use. Size, height and space for equipment are set around your workplace.',
    hy: 'Սեղան կամ վաճառասեղան մաշակայուն մակերեսով՝ ամենօրյա բեռի համար։ Չափերը, բարձրությունը և տեխնիկայի տեղերը ընտրում ենք ձեր աշխատատեղին համապատասխան։' },
  stairs: { stats: [4, 5, 4, 4],
    ru: 'Используем пространство под лестницей, которое обычно пустует: шкафы, выдвижные ящики и ниши по косому профилю. Каждая деталь режется по замеру на месте.',
    en: 'We use the space under the stairs that usually sits empty: cabinets, pull-out drawers and niches along the sloped profile. Every part is cut to on-site measurements.',
    hy: 'Օգտագործում ենք աստիճանների տակի սովորաբար դատարկ տարածքը՝ պահարաններ, դուրս եկող դարակներ և խորշեր թեք պրոֆիլով։ Յուրաքանչյուր մանրամասն կտրվում է տեղում արված չափագրմամբ։' },
};

// порядок списка = порядок на сайте
const WORKS = [
  { id: 20, cat: 'shelving',
    ru: ['Стеллаж с подсветкой', 'Высокий открытый стеллаж из тёмного дерева с подсветкой каждой полки.'],
    en: ['Backlit shelving unit', 'A tall open shelving unit in dark wood with every shelf lit.'],
    hy: ['Լուսավորվող դարակաշար', 'Բարձր բաց դարակաշար մուգ փայտից՝ յուրաքանչյուր դարակի լուսավորությամբ։'] },
  { id: 36, cat: 'bedside',
    ru: ['Прикроватная тумба с рифлёными фасадами', 'Светлая тумба с двумя ящиками, рифлёными фасадами и золотистыми кольцевыми ручками.'],
    en: ['Bedside table with fluted fronts', 'A light bedside table with two drawers, fluted fronts and golden ring handles.'],
    hy: ['Մահճակալի կողքի տումբա ակոսավոր ճակատներով', 'Բաց գույնի տումբա երկու դարակով, ակոսավոր ճակատներով և ոսկեգույն օղակաձև բռնակներով։'] },
  { id: 22, cat: 'bedside',
    ru: ['Прикроватная тумба с ротангом', 'Крупный план: ящик с плетёной ротанговой вставкой в рамке из тёмного дерева.'],
    en: ['Bedside table with rattan', 'Close-up: a drawer with a woven rattan insert in a dark-wood frame.'],
    hy: ['Մահճակալի կողքի տումբա ռոտանգով', 'Մոտ պլան՝ դարակ ռոտանգե հյուսածո ներդիրով՝ մուգ փայտե շրջանակում։'] },
  { id: 37, cat: 'chest',
    ru: ['Низкая тумба из массива', 'Тумба с гладкими фасадами из ореховой древесины, рисунок волокон идёт по дверцам.'],
    en: ['Low solid-wood cabinet', 'A cabinet with smooth walnut-toned fronts, the grain running across the doors.'],
    hy: ['Ցածր տումբա զանգվածից', 'Տումբա հարթ ճակատներով ընկուզենու երանգի փայտից, փայտի նախշը անցնում է դռների վրայով։'] },
  { id: 15, cat: 'stairs',
    ru: ['Шкафы под лестницей', 'Распашные шкафы и выдвижные ящики в пространстве под лестницей.'],
    en: ['Cabinets under the stairs', 'Hinged cabinets and pull-out drawers in the space under the stairs.'],
    hy: ['Պահարաններ աստիճանների տակ', 'Բացվող պահարաններ և դուրս եկող դարակներ աստիճանների տակի տարածքում։'] },
  { id: 38, cat: 'chest',
    ru: ['Комод с навесным шкафом и полкой', 'Комод на шесть ящиков из тёмного дерева, навесной шкаф и полка с подсветкой.'],
    en: ['Chest of drawers with wall cabinet and shelf', 'A six-drawer chest in dark wood, a wall cabinet and a backlit shelf.'],
    hy: ['Կոմոդ կախովի պահարանով և դարակով', 'Մուգ փայտե վեց դարակով կոմոդ, կախովի պահարան և լուսավորվող դարակ։'] },
  { id: 28, cat: 'wardrobe',
    ru: ['Шкаф до потолка', 'Белый распашной шкаф до потолка с вертикальными золотистыми ручками.'],
    en: ['Floor-to-ceiling wardrobe', 'A white hinged wardrobe up to the ceiling with long vertical golden handles.'],
    hy: ['Առաստաղ հասնող պահարան', 'Սպիտակ բացվող պահարան առաստաղից առաստաղ՝ երկար ուղղահայաց ոսկեգույն բռնակներով։'] },
  { id: 33, cat: 'chest',
    ru: ['Навесная консоль', 'Подвесная консоль из тёмного дерева с красной столешницей и ящиком.'],
    en: ['Wall-mounted console', 'A wall-mounted console in dark wood with a red top and a drawer.'],
    hy: ['Կախովի կոնսոլ', 'Մուգ փայտե կախովի կոնսոլ կարմիր մակերեսով և դարակով։'] },
  { id: 23, cat: 'kitchen',
    ru: ['Классическая белая кухня', 'Фасады с филёнкой и резным декором, верхние шкафы со стеклом, тёмная столешница.'],
    en: ['Classic white kitchen', 'Panelled fronts with carved decoration, glazed wall cabinets and a dark worktop.'],
    hy: ['Դասական սպիտակ խոհանոց', 'Ճակատներ ֆիլյոնկայով և փորագիր դեկորով, ապակեպատ վերևի պահարաններ, մուգ մակերես։'] },
  { id: 32, cat: 'tv',
    ru: ['Тумба под телевизор с реечной стеной', 'Длинная навесная тумба с ящиками и стена из реек с подсветкой.'],
    en: ['TV unit with a slatted wall', 'A long wall-mounted unit with drawers and a lit slatted wall.'],
    hy: ['Հեռուստացույցի տակդիր ռեյկաներով պատով', 'Երկար կախովի տակդիր դարակներով և լուսավորվող ռեյկաներով պատ։'] },
  { id: 4, cat: 'bedside',
    ru: ['Прикроватная тумба с ящиком и нишей', 'Тумба из тёмного дерева с ящиком, плетёной вставкой в фасаде и открытой нишей.'],
    en: ['Bedside table with a drawer and niche', 'A dark-wood table with a drawer, a woven insert in the front and an open niche.'],
    hy: ['Մահճակալի կողքի տումբա դարակով և խորշով', 'Մուգ փայտե տումբա դարակով, ճակատում հյուսածո ներդիրով և բաց խորշով։'] },
  { id: 30, cat: 'shelving',
    ru: ['Стеллаж с закрытыми секциями', 'Высокий светлый шкаф: открытые полки и закрытые секции с вертикальными рейками.'],
    en: ['Shelving with closed sections', 'A tall light unit: open shelves and closed sections with vertical slats.'],
    hy: ['Դարակաշար փակ հատվածներով', 'Բարձր բաց գույնի պահարան՝ բաց դարակներ և փակ հատվածներ ուղղահայաց ռեյկաներով։'] },
  { id: 25, cat: 'kitchen',
    ru: ['Кухня оливкового цвета', 'Фасады с филёнкой, верхние шкафы с остеклением, каменный фартук и столешница.'],
    en: ['Olive-green kitchen', 'Panelled fronts, glazed wall cabinets, and a stone splashback and worktop.'],
    hy: ['Ձիթապտղագույն խոհանոց', 'Ճակատներ ֆիլյոնկայով, ապակեպատ վերևի պահարաններ, քարե ֆարտուկ և մակերես։'] },
  { id: 29, cat: 'wardrobe',
    ru: ['Шкаф и комод для прихожей', 'Распашной шкаф и комод оливкового цвета с филёнкой.'],
    en: ['Hallway wardrobe and chest', 'A hinged wardrobe and a chest of drawers in olive green with panelling.'],
    hy: ['Միջանցքի պահարան և կոմոդ', 'Բացվող պահարան և կոմոդ ձիթապտղագույն՝ ֆիլյոնկայով։'] },
  { id: 19, cat: 'wardrobe',
    ru: ['Шкаф с ящиками', 'Белый шкаф с распашными дверцами, ящиками и металлическими ручками.'],
    en: ['Wardrobe with drawers', 'A white wardrobe with hinged doors, drawers and metal handles.'],
    hy: ['Պահարան դարակներով', 'Սպիտակ պահարան բացվող դռներով, դարակներով և մետաղական բռնակներով։'] },
  { id: 24, cat: 'kitchen',
    ru: ['Белая кухня с золотистыми ручками', 'Длинный гарнитур с белыми фасадами, чёрной столешницей и золотистыми ручками.'],
    en: ['White kitchen with golden handles', 'A long set with white fronts, a black worktop and golden handles.'],
    hy: ['Սպիտակ խոհանոց ոսկեգույն բռնակներով', 'Երկար հավաքածու սպիտակ ճակատներով, սև մակերեսով և ոսկեգույն բռնակներով։'] },
  { id: 13, cat: 'bedside',
    ru: ['Туалетный столик с тумбой', 'Навесной столик с ящиком и тумба с ящиками, рифлёные фасады.'],
    en: ['Dressing table with drawers', 'A wall-mounted table with a drawer and a pedestal with drawers, fluted fronts.'],
    hy: ['Զարդասեղան տումբայով', 'Կախովի սեղան դարակով և տումբա դարակներով, ակոսավոր ճակատներ։'] },
  { id: 16, cat: 'vanity',
    ru: ['Мебель для ванной', 'Подвесной шкаф с древесным фасадом и подсветкой, зелёная тумба под умывальник.'],
    en: ['Bathroom furniture', 'A wall cabinet with a wood front and lighting, and a green vanity unit.'],
    hy: ['Լոգարանի կահույք', 'Կախովի պահարան փայտե ճակատով և լուսավորությամբ, կանաչ տակդիր լվացարանի համար։'] },
  { id: 26, cat: 'kitchen',
    ru: ['Современная серая кухня', 'Матовые серые фасады без ручек и встроенная техника.'],
    en: ['Modern grey kitchen', 'Matt grey handleless fronts and built-in appliances.'],
    hy: ['Ժամանակակից մոխրագույն խոհանոց', 'Մատ մոխրագույն ճակատներ առանց բռնակների և ներկառուցված տեխնիկա։'] },
  { id: 31, cat: 'shelving',
    ru: ['Книжный стеллаж', 'Встроенный стеллаж с открытыми полками и закрытыми секциями, круглые ручки.'],
    en: ['Bookshelf', 'A built-in unit with open shelves and closed sections, with round knobs.'],
    hy: ['Գրադարակ', 'Ներկառուցված դարակաշար բաց դարակներով և փակ հատվածներով, կլոր բռնակներ։'] },
  { id: 2, cat: 'vanity',
    ru: ['Тумба с умывальником', 'Светлая тумба под столешницу с раковиной: дверцы и ящики.'],
    en: ['Vanity unit', 'A light vanity unit under the countertop basin, with doors and drawers.'],
    hy: ['Լվացարանով տակդիր', 'Բաց գույնի տակդիր լվացարանի համար՝ դռներով և դարակներով։'] },
  { id: 11, cat: 'tv',
    ru: ['Стена для телевизора с подсветкой', 'Реечные панели из тёмного дерева, тумба и стеллаж с подсветкой полок.'],
    en: ['TV wall with lighting', 'Slatted dark-wood panels, a low unit and shelving with backlit shelves.'],
    hy: ['Հեռուստացույցի պատ լուսավորությամբ', 'Մուգ փայտե ռեյկաներով պանելներ, տակդիր և լուսավորվող դարակաշար։'] },
  { id: 27, cat: 'kitchen',
    ru: ['Кухня со светлыми матовыми фасадами', 'Угловой гарнитур до потолка со встроенной техникой и тёмной столешницей.'],
    en: ['Kitchen with light matt fronts', 'A floor-to-ceiling corner set with built-in appliances and a dark worktop.'],
    hy: ['Խոհանոց բաց մատ ճակատներով', 'Անկյունային հավաքածու առաստաղից առաստաղ՝ ներկառուցված տեխնիկայով և մուգ մակերեսով։'] },
  { id: 35, cat: 'desk',
    ru: ['Рабочий стол со стеллажом', 'Широкая столешница, открытый стеллаж из тёмного дерева и навесные шкафы.'],
    en: ['Desk with shelving', 'A wide worktop, an open dark-wood shelving unit and wall cabinets.'],
    hy: ['Աշխատասեղան դարակաշարով', 'Լայն մակերես, մուգ փայտե բաց դարակաշար և կախովի պահարաններ։'] },
  { id: 8, cat: 'desk',
    ru: ['Рабочий стол с навесными шкафами', 'Стол и навесные шкафы со светлыми фасадами.'],
    en: ['Desk with wall cabinets', 'A desk and wall cabinets with light fronts.'],
    hy: ['Աշխատասեղան կախովի պահարաններով', 'Սեղան և կախովի պահարաններ բաց ճակատներով։'] },
  { id: 6, cat: 'desk',
    ru: ['Стойка с подсветкой', 'Длинная стойка с подсветкой для торгового или офисного помещения.'],
    en: ['Counter with lighting', 'A long counter with lighting for a shop or an office.'],
    hy: ['Վաճառասեղան լուսավորությամբ', 'Երկար վաճառասեղան լուսավորությամբ՝ խանութի կամ գրասենյակի համար։'] },
  { id: 21, cat: 'tv',
    ru: ['Подвесная тумба под телевизор', 'Длинная навесная тумба с округлыми торцами, деревянными фасадами и светлой столешницей.'],
    en: ['Wall-mounted TV unit', 'A long wall-mounted unit with rounded ends, wooden fronts and a light top.'],
    hy: ['Կախովի տակդիր հեռուստացույցի համար', 'Երկար կախովի տակդիր կլորացված եզրերով, փայտե ճակատներով և բաց մակերեսով։'] },
  { id: 17, cat: 'kitchen',
    ru: ['Кухонный гарнитур с витринами', 'Светлые фасады с филёнкой, верхние шкафы со стеклом.'],
    en: ['Kitchen set with glass cabinets', 'Light panelled fronts and glazed wall cabinets.'],
    hy: ['Խոհանոցային հավաքածու ապակեպատ պահարաններով', 'Բաց ճակատներ ֆիլյոնկայով, վերևի պահարաններ ապակիով։'] },
  { id: 34, cat: 'vanity',
    ru: ['Тумба под умывальник с ящиками', 'Серая тумба с рифлёными фасадами и белой столешницей под накладную раковину.'],
    en: ['Vanity unit with drawers', 'A grey unit with fluted fronts and a white top for a countertop basin.'],
    hy: ['Լվացարանի տակդիր դարակներով', 'Մոխրագույն տակդիր ակոսավոր ճակատներով և սպիտակ մակերեսով՝ դրվող լվացարանի համար։'] },
];

(() => {
  const $ = (s) => document.querySelector(s);
  const SHOWN = 6; // на компьютере и планшете сразу видно столько работ в разделе «Все»; на телефоне ряд листается
  const phone = matchMedia('(max-width: 600px)');
  const more = $('#work-more');
  let expanded = false;
  const grid = $('#gallery');
  const chips = $('#work-chips');
  const dialog = $('#work');
  const file = (w, small) => `img/portfolio/${small ? 's/' : ''}w${String(w.id).padStart(2, '0')}.webp`;
  let cat = 'all';
  let shown = []; // работы, которые сейчас видны: по ним листает окно просмотра
  let index = 0;

  for (const w of WORKS) {
    const [title, text] = L(w);
    const li = document.createElement('li');
    li.dataset.cat = w.cat;
    li.innerHTML = `<button type="button" class="shot"><img data-src="${file(w, true)}" alt="${title}" width="640" height="640" loading="lazy" decoding="async"><span><b>${title}</b></span></button>`;
    li.querySelector('button').addEventListener('click', () => open(w));
    w.li = li;
    grid.append(li);
  }

  for (const [key, names] of WORK_CATS) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = L(names);
    b.dataset.cat = key;
    b.addEventListener('click', () => { cat = key; expanded = false; apply(); grid.scrollTo({ left: 0 }); });
    chips.append(b);
  }

  function apply() {
    const list = WORKS.filter((w) => cat === 'all' || w.cat === cat);
    const limit = cat === 'all' && !expanded && !phone.matches ? SHOWN : list.length;
    shown = list.slice(0, limit);
    for (const w of WORKS) w.li.hidden = !shown.includes(w);
    // картинки скрытых работ не качаем: адрес подставляется, когда работа становится видна
    for (const w of shown) { const img = w.li.firstChild.firstChild; if (img.dataset.src) { img.src = img.dataset.src; delete img.dataset.src; } }
    for (const b of chips.children) b.setAttribute('aria-pressed', String(b.dataset.cat === cat));
    more.hidden = list.length <= limit;
    arrows();
  }
  more.addEventListener('click', () => { expanded = true; apply(); });
  phone.addEventListener('change', apply);
  // стрелки на компьютере: листают ряд на ширину видимой части
  const page = (dir) => grid.scrollBy({ left: dir * grid.clientWidth * 0.9, behavior: 'smooth' });
  $('#gal-prev').addEventListener('click', () => page(-1));
  $('#gal-next').addEventListener('click', () => page(1));
  function arrows() {
    $('#gal-prev').hidden = grid.scrollLeft < 8;
    $('#gal-next').hidden = grid.scrollLeft + grid.clientWidth > grid.scrollWidth - 8;
  }
  grid.addEventListener('scroll', arrows, { passive: true });
  addEventListener('resize', arrows);

  function open(w) {
    index = Math.max(0, shown.indexOf(w));
    if (!dialog.open) dialog.showModal();
    show(w);
  }
  function show(w) {
    const [title, text] = L(w);
    $('#work-img').src = file(w);
    $('#work-img').alt = title;
    $('#work-cat').textContent = L(WORK_CATS.find(([key]) => key === w.cat)[1]);
    const h = $('#work-name');
    h.textContent = title;
    // длинное название ужимаем, чтобы оно оставалось в одну строку
    h.style.fontSize = '';
    if (h.clientWidth > 0 && matchMedia('(min-width: 901px)').matches && h.scrollWidth > h.clientWidth) {
      h.style.fontSize = `${parseFloat(getComputedStyle(h).fontSize) * h.clientWidth / h.scrollWidth * 0.98}px`;
    }
    $('#work-text').textContent = text;
    const info = WORK_INFO[w.cat];
    $('#work-more-text').textContent = L(info);
    $('#work-stats').innerHTML = WORK_STATS.map((n, i) => `<li><span>${L(n)}</span><span class="meter" aria-hidden="true">${'<i class="on"></i>'.repeat(info.stats[i])}${'<i></i>'.repeat(5 - info.stats[i])}</span></li>`).join('');
    dialog.current = w;
  }
  function step(d) {
    index = (index + d + shown.length) % shown.length;
    show(shown[index]);
  }
  $('#work-prev').addEventListener('click', () => step(-1));
  $('#work-next').addEventListener('click', () => step(1));
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  // «Оставить заявку»: название работы сразу попадает в заявку
  $('#work-ask').addEventListener('click', () => {
    dialog.close();
    window.askFor(`${t('Хочу такую же')}: ${L(dialog.current)[0]}`);
  });

  apply();
})();
