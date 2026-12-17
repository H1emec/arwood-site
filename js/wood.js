// Древесина: карточки и окно с описанием. Чтобы добавить породу, положите фото в img/wood и добавьте блок в список WOODS.
// hardness и price: от 1 до 5. Тексты на трёх языках: ru, en, hy. Нужен L() из js/works.js.
const WOODS = [
  { id: 'oak', hardness: 4, durability: 4, moisture: 4, stability: 3, workability: 3, latin: 'Quercus',
    ru: { name: 'Дуб золотистый', tag: 'Прочная классика',
      text: 'Светлый дуб с тёплым золотистым оттенком и выразительным рисунком волокон. Одна из самых популярных пород для мебели: служит десятилетиями.',
      pros: ['Высокая твёрдость и износостойкость', 'Хорошо держит шипы и крепёж: мебель не разбалтывается', 'Красивый заметный рисунок древесины', 'Хорошо переносит влажность, поверхность можно заново отшлифовать'],
      cons: ['Тяжёлый массив', 'Дороже сосны и бука', 'Дубильные вещества могут оставлять тёмные пятна при контакте с железом и водой'],
      best: 'Столы, стулья, кухни, шкафы, лестницы',
      use: 'Из дуба делают столы, стулья, комоды, тумбы, кухонные фасады и лестницы, то есть вещи, на которые каждый день приходится нагрузка. Причина в свойствах: дуб твёрдый (примерно от 1100 до 1350 фунтов по шкале Янки), очень прочный на сжатие и изгиб и гасит удары, не раскалываясь. Он надёжно держит шипы и крепёж, поэтому мебель не разбалтывается, а светлый дуб с заметным рисунком не нужно прятать под краской. Искусственно состарить его трудно, зато он хорошо стареет сам: поверхность можно отшлифовать и обновить маслом или лаком. Для кухонь и столов дуб выбирают ещё и потому, что он хорошо переносит влажность и частую уборку, особенно белый дуб, у которого стойкость к гниению выше, чем у красного.' },
    en: { name: 'Golden oak', tag: 'Durable classic',
      text: 'Light oak with a warm golden tone and a bold grain pattern. One of the most popular woods for furniture and it lasts for decades.',
      pros: ['High hardness and wear resistance', 'Holds joints and fixings well, so furniture does not loosen', 'Beautiful, clearly visible grain', 'Copes well with humidity and can be sanded back to new'],
      cons: ['Heavy solid wood', 'More expensive than pine and beech', 'Tannins can leave dark stains after contact with iron and water'],
      best: 'Tables, chairs, kitchens, wardrobes, stairs',
      use: 'Oak is used for tables, chairs, chests of drawers, bedside tables, kitchen fronts and stairs, that is, pieces that carry a load every day. The reason is its properties: oak is hard (roughly 1,100 to 1,350 lbf on the Janka scale), very strong in compression and bending, and it absorbs impacts without splitting. It holds joints and fixings firmly, so furniture does not loosen, and light oak with a clear grain does not need to be hidden under paint. It is hard to age artificially, but it ages well on its own: the surface can be sanded and renewed with oil or lacquer. Oak is also chosen for kitchens and tables because it tolerates moisture and frequent cleaning well, especially white oak, which resists rot better than red oak.' },
    hy: { name: 'Ոսկեգույն կաղնի', tag: 'Ամուր դասականը',
      text: 'Բաց կաղնի տաք ոսկեգույն երանգով և արտահայտիչ նախշով։ Կահույքի համար ամենատարածված փայտատեսակներից է և ծառայում է տասնամյակներ։',
      pros: ['Բարձր կարծրություն և մաշակայունություն', 'Լավ է պահում միացումներն ու ամրակները, կահույքը չի թուլանում', 'Գեղեցիկ, ակնառու նախշ', 'Լավ է դիմանում խոնավությանը, մակերեսը կարելի է նորից հղկել'],
      cons: ['Ծանր զանգված', 'Ավելի թանկ է, քան սոճին և հաճարենին', 'Դաբաղանյութերը երկաթի և ջրի հետ շփվելիս կարող են մուգ բծեր թողնել'],
      best: 'Սեղաններ, աթոռներ, խոհանոցներ, պահարաններ, աստիճաններ',
      use: 'Կաղնուց պատրաստում են սեղաններ, աթոռներ, կոմոդներ, տումբաներ, խոհանոցային ճակատներ և աստիճաններ, այսինքն՝ իրեր, որոնք ամեն օր բեռ են կրում։ Պատճառը նրա հատկություններն են. կաղնին կարծր է (Յանկայի սանդղակով մոտավորապես 1100–1350 ֆունտ), շատ ամուր է սեղմման և ծռման նկատմամբ և հարվածները կլանում է առանց պատռվելու։ Այն հուսալի է պահում միացումներն ու ամրակները, ուստի կահույքը չի թուլանում, իսկ նկատելի նախշով բաց կաղնին ներկի տակ թաքցնելու կարիք չունի։ Այն դժվար է արհեստականորեն ծերացնել, բայց ինքնուրույն լավ է ծերանում. մակերեսը կարելի է հղկել և թարմացնել յուղով կամ լաքով։ Կաղնին խոհանոցների և սեղանների համար ընտրում են նաև այն պատճառով, որ լավ է դիմանում խոնավությանը և հաճախակի մաքրմանը, հատկապես սպիտակ կաղնին, որի փտման նկատմամբ կայունությունը կարմիր կաղնուց բարձր է։' } },

  { id: 'red-oak', hardness: 4, durability: 3, moisture: 2, stability: 3, workability: 3, latin: 'Quercus rubra',
    ru: { name: 'Красный дуб', tag: 'Тёплый розоватый оттенок',
      text: 'Родственник обычного дуба с розоватым или красноватым оттенком и крупным рисунком. Тёплая и доступная порода для интерьера.',
      pros: ['Прочный и твёрдый', 'Приятный тёплый цвет', 'Хорошо принимает морилку, масло и лак', 'Обычно дешевле белого дуба'],
      cons: ['Более пористый: воды боится сильнее, чем белый дуб', 'Для влажных помещений и улицы подходит слабо', 'Цвет заметно меняется при тонировании'],
      best: 'Мебель для гостиной и спальни, фасады, столы',
      use: 'Из красного дуба делают буфеты, комоды, шкафы для гостиной и спальни, столы и фасады. В Северной Америке красный дуб считается эталоном твёрдости мебельных пород (1290 фунтов по шкале Янки), поэтому он хорошо сопротивляется вмятинам и царапинам и годится для вещей, которыми пользуются каждый день. Волокна у него более пористые, чем у белого дуба, а стойкость к влаге ниже, поэтому его выбирают для мебели в сухих комнатах: гостиной, спальни, кабинета. Тёплый розоватый оттенок и крупный рисунок хорошо принимают морилку, масло и лак. Для кухни и ванной его лучше не брать: из-за пористости он хуже переносит воду, а в сухих комнатах даёт тот же запас прочности, что и обычный дуб, и обычно стоит дешевле белого.' },
    en: { name: 'Red oak', tag: 'Warm pinkish tone',
      text: 'A relative of common oak with a pinkish or reddish tone and a bold grain. A warm and affordable wood for interiors.',
      pros: ['Strong and hard', 'Pleasant warm colour', 'Takes stain, oil and lacquer well', 'Usually cheaper than white oak'],
      cons: ['More porous, so it fears water more than white oak', 'Not well suited to wet rooms or outdoors', 'The colour changes noticeably when tinted'],
      best: 'Living room and bedroom furniture, fronts, tables',
      use: 'Red oak is used for sideboards, chests of drawers, living room and bedroom cabinets, tables and fronts. In North America red oak is the benchmark for hardness among furniture woods (1,290 lbf on the Janka scale), so it resists dents and scratches and suits things used every day. Its grain is more porous than white oak and it is less resistant to moisture, so it is chosen for furniture in dry rooms: living rooms, bedrooms and studies. The warm pinkish tone and bold grain take stain, oil and lacquer well. It is better not to use it in kitchens or bathrooms: being porous, it tolerates water less well, but in dry rooms it gives the same strength reserve as ordinary oak and usually costs less than white oak.' },
    hy: { name: 'Կարմիր կաղնի', tag: 'Տաք վարդագույն երանգ',
      text: 'Սովորական կաղնու ազգականը՝ վարդագույն կամ կարմրավուն երանգով և խոշոր նախշով։ Տաք և մատչելի փայտատեսակ ինտերիերի համար։',
      pros: ['Ամուր և կոշտ', 'Հաճելի տաք գույն', 'Լավ է ընդունում մուրը, յուղը և լաքը', 'Սովորաբար ավելի էժան է, քան սպիտակ կաղնին'],
      cons: ['Ավելի ծակոտկեն է՝ ջրից վախենում է ավելի, քան սպիտակ կաղնին', 'Խոնավ սենյակների և դրսի համար թույլ է հարմար', 'Երանգավորելիս գույնը նկատելիորեն փոխվում է'],
      best: 'Հյուրասենյակի և ննջասենյակի կահույք, ճակատներ, սեղաններ',
      use: 'Կարմիր կաղնուց պատրաստում են բուֆետներ, կոմոդներ, հյուրասենյակի և ննջասենյակի պահարաններ, սեղաններ և ճակատներ։ Հյուսիսային Ամերիկայում կարմիր կաղնին կահույքի փայտատեսակների կարծրության չափանիշ է համարվում (Յանկայի սանդղակով 1290 ֆունտ), ուստի լավ է դիմանում փոսիկներին ու քերծվածքներին և հարմար է ամեն օր օգտագործվող իրերի համար։ Նրա մանրաթելերն ավելի ծակոտկեն են, քան սպիտակ կաղնունը, իսկ խոնավության նկատմամբ կայունությունը՝ ավելի ցածր, ուստի այն ընտրում են չոր սենյակների կահույքի համար՝ հյուրասենյակ, ննջասենյակ, աշխատասենյակ։ Տաք վարդագույն երանգն ու խոշոր նախշը լավ են ընդունում մորիլկա, յուղ և լաք։ Խոհանոցի և լոգարանի համար այն ավելի լավ է չընտրել. ծակոտկեն լինելու պատճառով ջուրը ավելի վատ է տանում, իսկ չոր սենյակներում տալիս է սովորական կաղնու ամրության նույն պաշարը և սովորաբար ավելի էժան է, քան սպիտակ կաղնին։' } },

  { id: 'walnut', hardness: 3, durability: 3, moisture: 3, stability: 4, workability: 5, latin: 'Juglans regia',
    ru: { name: 'Орех европейский', tag: 'Благородный и податливый',
      text: 'Тёплая коричневая древесина с волнистым рисунком и мягким блеском. Любимый материал мастеров для резьбы, в том числе для армянских орнаментов.',
      pros: ['Глубокий красивый цвет и рисунок', 'После сушки мало деформируется', 'Хорошо режется и обрабатывается: подходит для резьбы', 'Красиво полируется и покрывается маслом'],
      cons: ['Мягче дуба: вмятины и царапины появляются быстрее', 'Дорогая порода', 'Цвет со временем меняется на свету'],
      best: 'Корпусная мебель, столы, комоды, резные элементы',
      use: 'Из европейского ореха делают прикроватные тумбы, комоды, консоли, корпусную мебель и резные детали. Орех относится к самым приятным в обработке породам: волокно ровное, он хорошо режется, шлифуется и полируется, поэтому подходит для точных соединений, плавных линий и резьбы, в том числе армянских орнаментов. Твёрдость у него средняя (около 1000 фунтов по шкале Янки), а после сушки форма остаётся стабильной, поэтому ящики не клинит, а большие фасады не ведёт. Глубокий коричневый цвет с волнистым рисунком не требует тонировки, достаточно масла или прозрачного лака. Поэтому орех часто выбирают для спальни, где важны спокойный тёплый цвет и аккуратные ящики, а также для мебели, которая должна выглядеть дорого без лишнего декора.' },
    en: { name: 'European walnut', tag: 'Noble and easy to work',
      text: 'Warm brown wood with a wavy grain and a soft sheen. A favourite of craftsmen for carving, including Armenian ornaments.',
      pros: ['Deep, beautiful colour and grain', 'Moves very little once dried', 'Cuts and shapes easily, ideal for carving', 'Polishes and oils beautifully'],
      cons: ['Softer than oak, so it dents and scratches sooner', 'An expensive wood', 'The colour changes over time in light'],
      best: 'Cabinets, tables, chests of drawers, carved details',
      use: 'European walnut is used for bedside tables, chests of drawers, console tables, cabinet furniture and carved details. Walnut is among the most pleasant woods to work: its grain is straight, and it cuts, sands and polishes cleanly, so it suits precise joints, flowing lines and carving, including Armenian ornaments. Its hardness is moderate (about 1,000 lbf on the Janka scale) and it stays stable after drying, so drawers do not jam and large fronts do not warp. The deep brown colour with a wavy grain needs no tinting; oil or clear lacquer is enough. That is why walnut is often chosen for bedrooms, where a calm warm colour and neat drawers matter, and for furniture that should look expensive without extra decoration.' },
    hy: { name: 'Եվրոպական ընկուզենի', tag: 'Ազնիվ և հեշտ մշակվող',
      text: 'Տաք շագանակագույն փայտ ալիքավոր նախշով և փափուկ փայլով։ Վարպետների սիրելի նյութն է փորագրության համար, այդ թվում՝ հայկական զարդանախշերի։',
      pros: ['Խորը գեղեցիկ գույն և նախշ', 'Չորանալուց հետո քիչ է դեֆորմացվում', 'Լավ է կտրվում և մշակվում, հարմար է փորագրության համար', 'Գեղեցիկ է փայլեցվում և յուղվում'],
      cons: ['Կաղնուց փափուկ է՝ փոսիկներն ու քերծվածքները շուտ են երևում', 'Թանկ փայտատեսակ է', 'Գույնը ժամանակի ընթացքում լույսի տակ փոխվում է'],
      best: 'Կորպուսային կահույք, սեղաններ, կոմոդներ, փորագիր դետալներ',
      use: 'Եվրոպական ընկուզենուց պատրաստում են մահճակալի կողքի տումբաներ, կոմոդներ, կոնսոլներ, կորպուսային կահույք և փորագիր դետալներ։ Ընկուզենին մշակման համար ամենահաճելի փայտատեսակներից է. մանրաթելը հավասար է, լավ է կտրվում, հղկվում և փայլեցվում, ուստի հարմար է ճշգրիտ միացումների, կորագիծ ձևերի և փորագրության համար, այդ թվում՝ հայկական զարդանախշերի։ Նրա կարծրությունը միջին է (Յանկայի սանդղակով մոտ 1000 ֆունտ), իսկ չորանալուց հետո ձևը կայուն է մնում, ուստի արկղերը չեն խրվում, իսկ մեծ ճակատները չեն ծռվում։ Ալիքաձև նախշով խոր շագանակագույն գույնը ներկման կարիք չունի, բավական է յուղը կամ թափանցիկ լաքը։ Ուստի ընկուզենին հաճախ ընտրում են ննջասենյակի համար, որտեղ կարևոր են հանգիստ տաք գույնն ու կոկիկ արկղերը, ինչպես նաև այն կահույքի համար, որը պետք է թանկ տեսք ունենա առանց ավելորդ դեկորի։' } },

  { id: 'black-walnut', hardness: 3, durability: 4, moisture: 3, stability: 5, workability: 5, latin: 'Juglans nigra',
    ru: { name: 'Чёрный орех', tag: 'Тёмный и статусный',
      text: 'Насыщенная шоколадно-коричневая древесина, иногда с фиолетовым оттенком. Выглядит дорого даже в простых формах.',
      pros: ['Глубокий тёмный цвет без морилки', 'Очень стабилен: почти не ведёт', 'Приятно шлифуется и обрабатывается', 'Хорошо смотрится с лёгкой отделкой маслом'],
      cons: ['Дорогой', 'Светлеет на свету: лучше не ставить под прямое солнце', 'На тёмной поверхности заметны пыль и царапины'],
      best: 'Тумбы, консоли, столы, акценты в интерьере',
      use: 'Из чёрного ореха делают столешницы, консоли, акцентные тумбы и цельные слэбы для столов. Эта порода известна стабильностью формы: широкие плиты ведёт заметно меньше, чем у многих других пород, а сердцевина устойчива к гниению и насекомым. Твёрдость средняя (около 1010 фунтов по шкале Янки), волокно ровное, древесина легко обрабатывается ручным и станочным инструментом, очень хорошо шлифуется и полируется. До конца XVIII века чёрный орех был главной породой для дорогой мебели в США, и сегодня его тёмный насыщенный цвет с крупным рисунком по-прежнему делает изделие центром интерьера. Для длинных консолей и столешниц это важно: плита сохраняет ровную поверхность на годы, а при необходимости её можно освежить маслом.' },
    en: { name: 'Black walnut', tag: 'Dark and prestigious',
      text: 'Rich chocolate-brown wood, sometimes with a purple tint. It looks expensive even in simple shapes.',
      pros: ['Deep dark colour without stain', 'Very stable and hardly warps', 'Sands and machines nicely', 'Looks great with a light oil finish'],
      cons: ['Expensive', 'Lightens in light, so keep it out of direct sun', 'Dust and scratches show on a dark surface'],
      best: 'Cabinets, console tables, tables, interior accents',
      use: 'Black walnut is used for tabletops, console tables, accent cabinets and solid slabs for tables. The species is known for its stability: wide panels move far less than in many other woods, and the heartwood resists rot and insects. Its hardness is moderate (about 1,010 lbf on the Janka scale), the grain is straight, and it is easy to work by hand and machine and sands and polishes very well. Until the end of the 18th century it was the main wood for fine furniture in the United States, and today its dark, rich colour and bold grain still make a piece the centre of the interior. This matters for long consoles and tabletops: the slab keeps a flat surface for years and can be refreshed with oil when needed.' },
    hy: { name: 'Սև ընկուզենի', tag: 'Մուգ և պատկառելի',
      text: 'Հագեցած շոկոլադագույն փայտ, երբեմն մանուշակագույն երանգով։ Թանկ տեսք ունի նույնիսկ պարզ ձևերում։',
      pros: ['Խորը մուգ գույն առանց մուրի', 'Շատ կայուն է՝ գրեթե չի ծռվում', 'Հաճելի է հղկվում և մշակվում', 'Լավ տեսք ունի թեթև յուղային ավարտով'],
      cons: ['Թանկ է', 'Լույսի տակ բացվում է՝ ավելի լավ է ուղիղ արևի տակ չդնել', 'Մուգ մակերեսին փոշին և քերծվածքները նկատելի են'],
      best: 'Տումբաներ, կոնսոլներ, սեղաններ, ինտերիերի ակցենտներ',
      use: 'Սև ընկուզենուց պատրաստում են սեղանի մակերեսներ, կոնսոլներ, ակցենտային տումբաներ և սեղանների համար ամբողջական սալեր։ Այս փայտատեսակը հայտնի է ձևի կայունությամբ. լայն սալերը շատ ավելի քիչ են շարժվում, քան շատ այլ փայտատեսակներինը, իսկ միջուկը դիմացկուն է փտման և միջատների նկատմամբ։ Կարծրությունը միջին է (Յանկայի սանդղակով մոտ 1010 ֆունտ), մանրաթելը ուղիղ է, ձեռքի և հաստոցային գործիքով հեշտ է մշակվում, շատ լավ է հղկվում և փայլեցվում։ Մինչև XVIII դարի վերջ ԱՄՆ-ում այն թանկարժեք կահույքի հիմնական փայտն էր, իսկ այսօր էլ մուգ հագեցած գույնն ու խոշոր նախշը իրը դարձնում են ինտերիերի կենտրոնը։ Սա կարևոր է երկար կոնսոլների և սեղանի մակերեսների համար. սալը տարիներ շարունակ պահպանում է հարթ մակերեսը և անհրաժեշտության դեպքում կարելի է թարմացնել յուղով։' } },

  { id: 'cherry', hardness: 3, durability: 3, moisture: 2, stability: 4, workability: 5, latin: 'Prunus',
    ru: { name: 'Вишня', tag: 'Тёплая, с глубокой патиной',
      text: 'Мелкий ровный рисунок и мягкий красновато-коричневый цвет, который со временем становится глубже и благороднее.',
      pros: ['Однородная плотная текстура', 'Приятно обрабатывается', 'Со временем красиво темнеет', 'Хорошо полируется'],
      cons: ['Мягче дуба: вмятины и царапины заметнее', 'При тонировании возможны пятна', 'Цвет меняется на свету неравномерно, если часть поверхности закрыта'],
      best: 'Спальни, туалетные столики, комоды, кабинеты',
      use: 'Из вишни делают комоды, туалетные столики, кабинетную мебель и спальные гарнитуры. Это одна из самых приятных в работе пород: её легко строгать, точить, сверлить и шлифовать, а полируется она до тёплого ровного блеска. Твёрдость средняя (около 950 фунтов по шкале Янки), чуть меньше, чем у ореха и клёна, но для спальни и кабинета этого достаточно. Свежая вишня светло-розовая или светло-коричневая, а на свету довольно быстро темнеет до глубокого красно-коричневого цвета, поэтому мебель со временем становится только благороднее. При тонировании вишня может пятнить, и мастера чаще используют прозрачное масло или лак. Поэтому вишню чаще берут для спальни и кабинета, где мебель стоит на одном месте и равномерно темнеет, и реже для вещей, которые будут частично прикрыты от света.' },
    en: { name: 'Cherry', tag: 'Warm, with a deep patina',
      text: 'A fine, even grain and a soft reddish-brown colour that grows deeper and richer with age.',
      pros: ['Even, dense texture', 'Pleasant to work', 'Darkens beautifully over time', 'Polishes well'],
      cons: ['Softer than oak, so dents and scratches show more', 'Staining can look blotchy', 'The colour changes unevenly if part of the surface is covered from light'],
      best: 'Bedrooms, dressing tables, chests of drawers, studies',
      use: 'Cherry is used for chests of drawers, dressing tables, study furniture and bedroom sets. It is one of the most pleasant woods to work: it planes, turns, drills and sands easily and polishes to a warm, even sheen. Its hardness is moderate (about 950 lbf on the Janka scale), a little below walnut and maple, but enough for bedrooms and studies. Freshly cut cherry is light pink or light brown, and in light it darkens fairly quickly to a deep reddish brown, so the furniture only becomes more noble with time. Cherry can blotch when stained, so makers more often use clear oil or lacquer. That is why cherry is more often chosen for bedrooms and studies, where furniture stays in one place and darkens evenly, and less often for pieces partly shaded from light.' },
    hy: { name: 'Բալենի', tag: 'Տաք, խորը պատինայով',
      text: 'Մանր հավասար նախշ և փափուկ կարմրաշագանակագույն երանգ, որը ժամանակի հետ դառնում է ավելի խորը և ազնիվ։',
      pros: ['Միատեսակ խիտ կառուցվածք', 'Հաճելի է մշակվում', 'Ժամանակի ընթացքում գեղեցիկ մգանում է', 'Լավ է փայլեցվում'],
      cons: ['Կաղնուց փափուկ է՝ փոսիկներն ու քերծվածքներն ավելի նկատելի են', 'Երանգավորելիս կարող են բծեր առաջանալ', 'Եթե մակերեսի մի մասը փակ է լույսից, գույնն անհավասար է փոխվում'],
      best: 'Ննջասենյակներ, զարդասեղաններ, կոմոդներ, աշխատասենյակներ',
      use: 'Բալենուց պատրաստում են կոմոդներ, զարդասեղաններ, աշխատասենյակի կահույք և ննջասենյակի հավաքածուներ։ Սա աշխատանքի համար ամենահաճելի փայտատեսակներից է. այն հեշտ է ռանդվում, խառատվում, ծակվում և հղկվում, իսկ փայլեցվում է մինչև տաք հավասար փայլ։ Կարծրությունը միջին է (Յանկայի սանդղակով մոտ 950 ֆունտ)՝ ընկուզենուց և թխկուց մի փոքր պակաս, բայց ննջասենյակի ու աշխատասենյակի համար բավարար։ Թարմ բալենին բաց վարդագույն կամ բաց շագանակագույն է, իսկ լույսի ազդեցությամբ բավական արագ մգանում է մինչև խոր կարմրաշագանակագույն, ուստի կահույքը ժամանակի հետ դառնում է ավելի ազնիվ։ Ներկելիս բալենին կարող է բծեր տալ, ուստի վարպետներն ավելի հաճախ օգտագործում են թափանցիկ յուղ կամ լաք։ Այդ պատճառով բալենին ավելի հաճախ ընտրում են ննջասենյակի և աշխատասենյակի համար, որտեղ կահույքը մնում է մեկ տեղում և հավասար է մգանում, և ավելի հազվադեպ՝ լույսից մասամբ ծածկվող իրերի համար։' } },

  { id: 'elm', hardness: 3, durability: 2, moisture: 2, stability: 3, workability: 2, latin: 'Ulmus',
    ru: { name: 'Вяз', tag: 'Живой рисунок, вязкая древесина',
      text: 'Светлая древесина с волнистой, живой текстурой. Очень вязкая: плохо раскалывается и держит удары.',
      pros: ['Выразительный рисунок волокон', 'Вязкая: хорошо выдерживает нагрузки и удары', 'Устойчива к раскалыванию', 'Подходит для гнутых и скруглённых деталей'],
      cons: ['Перекрёстные волокна усложняют обработку', 'При плохой сушке склонна к короблению', 'Качественный массив встречается реже'],
      best: 'Столы, стулья, столешницы, фасады с выразительным рисунком',
      use: 'Из вяза делают фасады, столы, столешницы, спинки кроватей и шкафы с выразительным рисунком, включая наплывы. Волокна вяза переплетены, поэтому древесина вязкая: она очень хорошо переносит удары и изгиб, с трудом раскалывается и не трескается возле шурупов и гвоздей. Твёрдость скромная (около 830 фунтов по шкале Янки), поэтому здесь важна не твёрдость, а ударная прочность. Те же переплетённые волокна затрудняют строгание и фрезеровку, а при сушке доски склонны к короблению, так что работать с вязом должен опытный мастер. Поэтому вяз выбирают за характер, а не за простоту: фасад из вяза или с наплывом выглядит как уникальная вещь, а надёжность креплений и устойчивость к ударам делают его практичным для шкафов и кроватей.' },
    en: { name: 'Elm', tag: 'Lively grain, tough wood',
      text: 'Light wood with a wavy, lively texture. Very tough: it resists splitting and takes impacts well.',
      pros: ['Expressive grain', 'Tough and takes loads and impacts well', 'Resists splitting', 'Good for bent and rounded parts'],
      cons: ['Interlocked grain makes machining harder', 'Prone to warping if poorly dried', 'Good quality solid wood is harder to find'],
      best: 'Tables, chairs, tabletops, fronts with a distinctive grain',
      use: 'Elm is used for fronts, tables, tabletops, bed frames and cabinets with a distinctive grain, including burr patterns. Elm fibres are interlocked, so the wood is tough: it withstands impact and bending very well, resists splitting and does not crack near screws and nails. Its hardness is modest (about 830 lbf on the Janka scale), so what matters is impact strength rather than hardness. The same interlocked grain makes planing and routing difficult, and boards tend to warp when drying, so elm calls for an experienced craftsman. So elm is chosen for character rather than simplicity: an elm or burr front looks like a unique piece, and secure fixings and impact resistance make it practical for cabinets and beds.' },
    hy: { name: 'Բրտենի', tag: 'Կենդանի նախշ, մածուցիկ փայտ',
      text: 'Բաց փայտ ալիքավոր, կենդանի կառուցվածքով։ Շատ մածուցիկ է՝ վատ է ճեղքվում և լավ է դիմանում հարվածներին։',
      pros: ['Արտահայտիչ նախշ', 'Մածուցիկ է՝ լավ է դիմանում բեռներին և հարվածներին', 'Դիմացկուն է ճեղքվելուն', 'Հարմար է ծռված և կլորացված դետալների համար'],
      cons: ['Խաչվող մանրաթելերը դժվարացնում են մշակումը', 'Վատ չորացման դեպքում հակված է ծռվելու', 'Որակյալ զանգվածն ավելի հազվադեպ է հանդիպում'],
      best: 'Սեղաններ, աթոռներ, սեղանների մակերեսներ, արտահայտիչ նախշով ճակատներ',
      use: 'Կնձենուց պատրաստում են արտահայտիչ նախշով ճակատներ, սեղաններ, սեղանի մակերեսներ, մահճակալի շրջանակներ և պահարաններ, այդ թվում՝ պալարներով։ Կնձենու մանրաթելերը միահյուսված են, ուստի փայտը մածուցիկ է. շատ լավ է դիմանում հարվածներին ու ծռմանը, դժվար է պատռվում և պտուտակների ու մեխերի մոտ չի ճաքում։ Կարծրությունը համեստ է (Յանկայի սանդղակով մոտ 830 ֆունտ), ուստի կարևորը ոչ թե կարծրությունն է, այլ հարվածակայունությունը։ Նույն միահյուսված մանրաթելերը դժվարացնում են ռանդումն ու ֆրեզերումը, իսկ չորանալիս տախտակները հակված են ծռվելու, ուստի կնձենու հետ պետք է աշխատի փորձառու վարպետ։ Ուստի կնձենին ընտրում են բնավորության համար, ոչ թե պարզության. կնձենուց կամ պալարավոր ճակատը եզակի իր է թվում, իսկ ամրակների հուսալիությունն ու հարվածակայունությունը այն գործնական են դարձնում պահարանների և մահճակալների համար։' } },

  { id: 'teak', hardness: 3, durability: 5, moisture: 5, stability: 5, workability: 4, latin: 'Tectona grandis',
    ru: { name: 'Тик', tag: 'Не боится воды',
      text: 'Золотисто-коричневая тропическая древесина с естественными маслами. Классика для мебели, которой приходится работать во влажной среде.',
      pros: ['Отлично переносит влагу и перепады температур', 'Не гниёт и устойчив к насекомым', 'Очень стабилен', 'Золотистый цвет, приятный на ощупь'],
      cons: ['Дорогая порода', 'Природные масла усложняют склейку и покрытие', 'Быстро затупляет инструмент', 'Тропическая древесина: важно брать с документами о происхождении'],
      best: 'Ванные, кухни, террасы, мебель для улицы',
      use: 'Из тика делают мебель для ванных комнат, кухонь, террас и садовую мебель. В его древесине много природных масел и смол (в том числе тектохинон), которые защищают её от влаги, грибка, гниения и насекомых без химической обработки. Высокое содержание кремнезёма делает тик твёрдым, но быстро тупит инструмент, а масла мешают склейке и покраске: лучше всего работают эпоксидные клеи, а поверхность чаще покрывают маслом. Без защиты на солнце тик становится серебристо-серым, и чтобы сохранить золотисто-коричневый цвет, его покрывают яхтным лаком. Это самая практичная порода для влажных помещений: тик годами работает в ванных комнатах и на открытых террасах, где другие породы ведёт или поражает грибок, хотя стоит он дороже.' },
    en: { name: 'Teak', tag: 'Not afraid of water',
      text: 'Golden-brown tropical wood with natural oils. A classic for furniture that has to live in a damp environment.',
      pros: ['Excellent resistance to moisture and temperature swings', 'Does not rot and resists insects', 'Very stable', 'Golden colour, pleasant to the touch'],
      cons: ['An expensive wood', 'Natural oils make gluing and finishing harder', 'Dulls tools quickly', 'A tropical wood, so documents of origin matter'],
      best: 'Bathrooms, kitchens, terraces, outdoor furniture',
      use: 'Teak is used for bathroom, kitchen and terrace furniture, as well as garden furniture. The wood is rich in natural oils and resins (including tectoquinone) that protect it from moisture, fungi, rot and insects without chemical treatment. A high silica content makes teak hard but dulls tools quickly, and the oils interfere with gluing and finishing: epoxy adhesives work best and the surface is more often finished with oil. Unprotected teak turns silver-grey in sun; to keep the golden brown colour it is coated with marine varnish. It is the most practical wood for damp rooms: teak works for years in bathrooms and on open terraces where other woods warp or are attacked by fungi, although it costs more.' },
    hy: { name: 'Տիկ', tag: 'Ջրից չի վախենում',
      text: 'Ոսկեշագանակագույն արևադարձային փայտ՝ բնական յուղերով։ Դասական ընտրություն կահույքի համար, որը պետք է աշխատի խոնավ միջավայրում։',
      pros: ['Հիանալի է դիմանում խոնավությանը և ջերմաստիճանի տատանումներին', 'Չի փտում և դիմացկուն է միջատներին', 'Շատ կայուն է', 'Ոսկեգույն գույն, հաճելի է շոշափելիս'],
      cons: ['Թանկ փայտատեսակ է', 'Բնական յուղերը դժվարացնում են սոսնձումն ու ծածկումը', 'Արագ բութացնում է գործիքները', 'Արևադարձային փայտ է, կարևոր են ծագման փաստաթղթերը'],
      best: 'Լոգարաններ, խոհանոցներ, տեռասներ, դրսի կահույք',
      use: 'Տիկից պատրաստում են լոգարանների, խոհանոցների և տեռասների կահույք, ինչպես նաև այգու կահույք։ Փայտում շատ են բնական յուղերն ու խեժերը (այդ թվում՝ տեկտոքինոն), որոնք առանց քիմիական մշակման պաշտպանում են այն խոնավությունից, սնկերից, փտումից և միջատներից։ Սիլիցիումի բարձր պարունակությունը տիկը դարձնում է կարծր, բայց գործիքները արագ բթանում են, իսկ յուղերը խանգարում են սոսնձմանը և ներկմանը. լավագույնս աշխատում են էպոքսիդային սոսինձները, իսկ մակերեսն ավելի հաճախ մշակում են յուղով։ Առանց պաշտպանության արևի տակ տիկը դառնում է արծաթագորշ. ոսկեգույն շագանակագույն գույնը պահելու համար այն ծածկում են նավային լաքով։ Սա խոնավ սենյակների համար ամենագործնական փայտատեսակն է. տիկը տարիներ շարունակ աշխատում է լոգարաններում և բաց տեռասներում, որտեղ այլ փայտատեսակները ծռվում են կամ վնասվում սնկերից, թեև ավելի թանկ է։' } },

  { id: 'makassar', hardness: 5, durability: 5, moisture: 4, stability: 3, workability: 1, latin: 'Diospyros celebica',
    ru: { name: 'Макассарский эбен', tag: 'Тёмный, полосатый, редкий',
      text: 'Одна из самых эффектных и дорогих пород: почти чёрная древесина с контрастными коричневыми полосами.',
      pros: ['Очень твёрдый и плотный', 'Яркий контрастный рисунок: мебель-акцент', 'Долговечен', 'Отлично полируется'],
      cons: ['Один из самых дорогих материалов', 'Тяжёлый и трудно обрабатывается', 'Редкая порода: чаще применяют шпон, вставки и отдельные детали'],
      best: 'Акцентные фасады, вставки, небольшие детали',
      use: 'Из макассарского эбена делают акцентные фасады, вставки, шпонированные панели, инкрустацию и небольшие детали, например для музыкальных инструментов. Это очень твёрдая и плотная древесина (около 3200 фунтов по шкале Янки, в два-три раза тверже дуба), поэтому она долго сохраняет вид и полируется до высокого блеска. Но из-за плотности и переплетённых волокон её трудно обрабатывать, она быстро тупит инструмент и может быть хрупкой в сердцевине, а деревья обычно невысокие. Поэтому из неё редко делают мебель целиком: чаще это тонкий шпон и декоративные детали, где важен контрастный рисунок, а не нагрузка. Вид внесён МСОП в список уязвимых, поэтому важен ответственный поставщик. Если нужен акцент без большой нагрузки, например фасад тумбы, вставка в столешницу или рамка, эбен даёт самый яркий рисунок среди всех пород в нашем списке.' },
    en: { name: 'Makassar ebony', tag: 'Dark, striped, rare',
      text: 'One of the most striking and expensive woods: almost black with contrasting brown stripes.',
      pros: ['Very hard and dense', 'Bold contrasting pattern, a statement piece', 'Long lasting', 'Polishes superbly'],
      cons: ['One of the most expensive materials', 'Heavy and hard to machine', 'A rare wood, so veneer, inlays and small parts are more common'],
      best: 'Accent fronts, inlays, small details',
      use: 'Macassar ebony is used for accent fronts, inlays, veneered panels, marquetry and small details such as musical instruments. It is very hard and dense (about 3,200 lbf on the Janka scale, two to three times harder than oak), so it keeps its look for a long time and polishes to a high shine. But its density and interlocked grain make it difficult to work, it dulls cutting edges quickly and can be brittle at the heart, and the trees are usually not tall. That is why it is rarely used for whole pieces: more often as thin veneer and decorative details where a contrasting pattern matters more than load. The species is listed as vulnerable by the IUCN, so a responsible supplier matters. If you need an accent without heavy load, such as a cabinet front, a tabletop inlay or a frame, ebony gives the most striking pattern of all the woods in our list.' },
    hy: { name: 'Մակասարյան էբենոս', tag: 'Մուգ, շերտավոր, հազվագյուտ',
      text: 'Ամենաէֆեկտային և թանկ փայտատեսակներից մեկը՝ գրեթե սև փայտ՝ կոնտրաստ շագանակագույն շերտերով։',
      pros: ['Շատ կոշտ և խիտ', 'Վառ կոնտրաստ նախշ՝ կահույք-ակցենտ', 'Երկարակյաց է', 'Հիանալի է փայլեցվում'],
      cons: ['Ամենաթանկ նյութերից մեկն է', 'Ծանր է և դժվար է մշակվում', 'Հազվագյուտ փայտատեսակ է, ուստի հաճախ կիրառվում են շպոն, ներդիրներ և առանձին դետալներ'],
      best: 'Ակցենտային ճակատներ, ներդիրներ, փոքր դետալներ',
      use: 'Մակասարյան էբենոսից պատրաստում են ակցենտային ճակատներ, ներդիրներ, երեսպատված վահանակներ, ինկրուստացիա և փոքր դետալներ, օրինակ՝ երաժշտական գործիքների համար։ Այն շատ կարծր և խիտ է (Յանկայի սանդղակով մոտ 3200 ֆունտ, կաղնուց երկու-երեք անգամ կարծր), ուստի երկար պահպանում է տեսքը և փայլեցվում է մինչև բարձր փայլ։ Սակայն խտության և միահյուսված մանրաթելերի պատճառով այն դժվար է մշակվում, գործիքները արագ բթացնում է և միջուկում կարող է փխրուն լինել, իսկ ծառերը սովորաբար բարձր չեն։ Այդ պատճառով այն հազվադեպ է օգտագործվում ամբողջական կահույքի համար. ավելի հաճախ՝ բարակ երեսպատման և դեկորատիվ դետալների տեսքով, որտեղ կարևոր է հակադրական նախշը, ոչ թե բեռը։ ՄԱՊՄ-ը այս տեսակը ներառել է խոցելիների ցանկում, ուստի կարևոր է ընտրել պատասխանատու մատակարար։ Եթե պետք է ակցենտ առանց մեծ բեռի, օրինակ՝ տումբայի ճակատ, սեղանի մակերեսի ներդիր կամ շրջանակ, էբենոսը տալիս է մեր ցանկի բոլոր փայտատեսակներից ամենավառ նախշը։' } },
];

(() => {
  const $ = (s) => document.querySelector(s);
  const grid = $('#wood-grid');
  const dialog = $('#wood-dialog');
  const meter = (n) => `<span class="meter" aria-hidden="true">${'<i class="on"></i>'.repeat(n)}${'<i></i>'.repeat(5 - n)}</span>`;
  // характеристики древесины: твёрдость (по Янке), долговечность (стойкость к гниению и насекомым), влагостойкость,
  // стабильность формы (усушка и коробление), обрабатываемость. Значения от 1 до 5, ориентировочные.
  const label = { hardness: t('Твёрдость'), durability: t('Долговечность'), moisture: t('Влагостойкость'), stability: t('Стабильность формы'), workability: t('Обрабатываемость') };
  let index = 0;

  WOODS.forEach((w, i) => {
    const d = L(w);
    const li = document.createElement('li');
    li.innerHTML = `
      <button type="button" class="wood-card">
        <span class="wood-shot"><img src="img/wood/s/${w.id}.webp" alt="" width="398" height="620" loading="lazy" decoding="async"></span>
        <span class="wood-name">${d.name}</span>
        <span class="wood-tag">${d.tag}</span>
        <span class="wood-meters"><span>${label.hardness} ${meter(w.hardness)}</span><span>${label.durability} ${meter(w.durability)}</span></span>
        <span class="wood-more">${t('Подробнее')}</span>
      </button>`;
    li.querySelector('button').addEventListener('click', () => open(i));
    grid.append(li);
  });

  function open(i) {
    // при переключении стрелками окно остаётся на том же месте: смотрели низ страницы, увидим низ следующей
    const wasOpen = dialog.open;
    const keepTop = dialog.scrollTop;
    const atBottom = wasOpen && keepTop + dialog.clientHeight >= dialog.scrollHeight - 4;
    index = (i + WOODS.length) % WOODS.length;
    const w = WOODS[index];
    const d = L(w);
    $('#wood-img').src = `img/wood/full/${w.id}.webp`;
    $('#wood-img').alt = d.name;
    $('#wood-example').src = `img/wood/ex/${w.id}.webp`;
    $('#wood-example').alt = `${t('Какую мебель делают и почему')}: ${d.name}`;
    $('#wood-name').textContent = d.name;
    $('#wood-latin').textContent = w.latin;
    $('#wood-text').textContent = d.text;
    $('#wood-pros').replaceChildren(...d.pros.map((s) => Object.assign(document.createElement('li'), { textContent: s })));
    $('#wood-cons').replaceChildren(...d.cons.map((s) => Object.assign(document.createElement('li'), { textContent: s })));
    $('#wood-best').textContent = d.best;
    $('#wood-use').textContent = d.use;
    $('#wood-rate').innerHTML = ['hardness', 'durability', 'moisture', 'stability', 'workability'].map((k) => `<p><span>${label[k]}</span> ${meter(w[k])}</p>`).join('');
    zoom(false);
    if (!wasOpen) dialog.showModal();
    dialog.scrollTop = !wasOpen ? 0 : atBottom ? dialog.scrollHeight : keepTop;
  }
  // приближение фото: колесо мыши (или щипок пальцами) приближает к месту под курсором, перетаскивание двигает кадр
  const photo = $('.wood-photo');
  const img = $('#wood-img');
  const MAX = 4;
  let s = 1, tx = 0, ty = 0;
  const pointers = new Map();
  let lastDist = 0;
  function apply(smooth) {
    // кадр не должен уезжать за границы самой доски
    const mx = (s - 1) * img.offsetWidth / 2, my = (s - 1) * img.offsetHeight / 2;
    tx = Math.min(mx, Math.max(-mx, tx));
    ty = Math.min(my, Math.max(-my, ty));
    img.style.transition = smooth ? '' : 'none';
    img.style.transform = s === 1 ? '' : `translate(${tx}px, ${ty}px) scale(${s})`;
    photo.classList.toggle('zoomed', s > 1);
  }
  function zoom(on) { if (!on) { s = 1; tx = ty = 0; apply(true); } }
  function zoomAt(clientX, clientY, next) {
    next = Math.min(MAX, Math.max(1, next));
    const r = img.getBoundingClientRect();
    // точка под курсором относительно центра неприближенного фото
    const cx = r.left + r.width / 2 - tx, cy = r.top + r.height / 2 - ty;
    const px = clientX - cx, py = clientY - cy;
    const k = next / s;
    tx = px - (px - tx) * k;
    ty = py - (py - ty) * k;
    s = next;
    if (s === 1) tx = ty = 0;
    apply(false);
  }
  photo.addEventListener('wheel', (e) => {
    // пока фото не приближено, колесо листает окно как обычно; приближение: двойной клик, затем колесо, или Ctrl и колесо
    if (s === 1 && !e.ctrlKey) return;
    e.preventDefault();
    zoomAt(e.clientX, e.clientY, s * Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0018)));
  }, { passive: false });
  photo.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.nav')) return;
    pointers.set(e.pointerId, e);
    lastDist = 0;
    photo.setPointerCapture(e.pointerId);
  });
  photo.addEventListener('pointermove', (e) => {
    const prev = pointers.get(e.pointerId);
    if (!prev) return;
    pointers.set(e.pointerId, e);
    if (pointers.size === 2) {
      const [p, q] = [...pointers.values()];
      const d = Math.hypot(p.clientX - q.clientX, p.clientY - q.clientY);
      if (lastDist) zoomAt((p.clientX + q.clientX) / 2, (p.clientY + q.clientY) / 2, s * d / lastDist);
      lastDist = d;
    } else if (s > 1) {
      tx += e.clientX - prev.clientX;
      ty += e.clientY - prev.clientY;
      apply(false);
    }
  });
  const release = (e) => { pointers.delete(e.pointerId); lastDist = 0; };
  photo.addEventListener('pointerup', release);
  photo.addEventListener('pointercancel', release);
  img.addEventListener('dblclick', (e) => { if (s > 1) zoom(false); else zoomAt(e.clientX, e.clientY, 2.5); });
  img.addEventListener('keydown', (e) => {
    const r = img.getBoundingClientRect();
    if (e.key === '+' || e.key === '=') zoomAt(r.left + r.width / 2, r.top + r.height / 2, s * 1.4);
    else if (e.key === '-') zoomAt(r.left + r.width / 2, r.top + r.height / 2, s / 1.4);
    else if (e.key === '0') zoom(false);
  });
  dialog.addEventListener('close', () => zoom(false));
  $('#wood-prev').addEventListener('click', () => open(index - 1));
  $('#wood-next').addEventListener('click', () => open(index + 1));
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  // на телефоне породы листаются свайпом вправо и влево, с анимацией
  const view = dialog.querySelector('.wood-view');
  let sx = 0, sy = 0, swiping = null, dx = 0, busy = false;
  view.addEventListener('touchstart', (e) => {
    swiping = null; dx = 0;
    if (busy || e.touches.length !== 1 || s > 1) return;
    sx = e.touches[0].clientX; sy = e.touches[0].clientY;
    swiping = false;
  }, { passive: true });
  view.addEventListener('touchmove', (e) => {
    if (swiping === null || e.touches.length !== 1) { swiping = null; return; }
    const mx = e.touches[0].clientX - sx, my = e.touches[0].clientY - sy;
    if (swiping === false) {
      if (Math.abs(mx) < 10 && Math.abs(my) < 10) return;
      if (Math.abs(mx) > Math.abs(my) * 1.4) swiping = true; else { swiping = null; return; }
    }
    dx = mx;
    view.style.transition = 'none';
    view.style.transform = `translateX(${dx * 0.55}px)`;
    view.style.opacity = String(1 - Math.min(Math.abs(dx) / 500, 0.5));
  }, { passive: true });
  const finish = () => {
    if (swiping !== true) { swiping = null; return; }
    swiping = null;
    const dir = dx < 0 ? 1 : -1;
    if (Math.abs(dx) < 70) {
      view.style.transition = 'transform .2s ease, opacity .2s ease';
      view.style.transform = ''; view.style.opacity = '';
      return;
    }
    busy = true;
    view.style.transition = 'transform .16s ease-in, opacity .16s ease-in';
    view.style.transform = `translateX(${-dir * 45}%)`;
    view.style.opacity = '0';
    setTimeout(() => {
      open(index + dir);
      view.style.transition = 'none';
      view.style.transform = `translateX(${dir * 45}%)`;
      void view.offsetWidth;
      view.style.transition = 'transform .24s cubic-bezier(.16,1,.3,1), opacity .24s ease-out';
      view.style.transform = ''; view.style.opacity = '';
      setTimeout(() => { view.style.transition = ''; busy = false; }, 260);
    }, 170);
  };
  view.addEventListener('touchend', finish);
  view.addEventListener('touchcancel', finish);
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') open(index - 1);
    if (e.key === 'ArrowRight') open(index + 1);
  });
})();
