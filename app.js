/* ================== ДАННЫЕ ПРАЙСА ================== */
/* unit: 'шт' | 'пог. м' | 'м²' | '—' | 'выезд' | 'объем'  (для '—' количество = 1) */
const DEFAULT_PRICES = [
  { group:"Розетки и подрозетники", items:[
    {id:"r1", name:"Установка розетки с заземлением", unit:"шт", price:200},
    {id:"r2", name:"Установка внутренней розетки", unit:"шт", price:130},
    {id:"r3", name:"Установка наружной розетки", unit:"шт", price:130},
    {id:"r4", name:"Установка компьютерной розетки RJ45 (интернет)", unit:"шт", price:180},
    {id:"r5", name:"Установка телефонной розетки RJ11/RJ12/RJ45", unit:"шт", price:180},
    {id:"r6", name:"Установка телевизионной розетки (ТВ)", unit:"шт", price:180},
    {id:"r7", name:"Установка подрозетника", unit:"шт", price:80},
    {id:"r8", name:"Установка распаечной коробки внутренней", unit:"шт", price:550},
    {id:"r9", name:"Установка распаечной коробки наружной", unit:"шт", price:400},
    {id:"r10", name:"Установка розетки для электроплиты", unit:"шт", price:350},
    {id:"r11", name:"Монтаж механизма внутренней розетки", unit:"шт", price:180},
    {id:"r12", name:"Установка двойной розетки в один подрозетник", unit:"шт", price:250},
    {id:"r13", name:"Монтаж наружной точки электропитания", unit:"шт", price:250},
    {id:"r14", name:"Монтаж точки электропитания скрытой электропроводки (без чашки)", unit:"шт", price:175},
    {id:"r15", name:"Замена розетки", unit:"шт", price:130},
    {id:"r16", name:"Замена механизма внутренней розетки", unit:"шт", price:250},
    {id:"r17", name:"Ремонт розетки", unit:"шт", price:280},
    {id:"r18", name:"Демонтаж розетки", unit:"шт", price:80},
  ]},
  { group:"Выключатели, переключатели, диммеры", items:[
    {id:"s1", name:"Установка выключателя одноклавишного накладного типа", unit:"шт", price:200},
    {id:"s2", name:"Установка выключателя двухклавишного накладного типа", unit:"шт", price:350},
    {id:"s3", name:"Установка внутреннего выключателя одноклавишного", unit:"шт", price:300},
    {id:"s4", name:"Установка внутреннего выключателя двухклавишного", unit:"шт", price:350},
    {id:"s5", name:"Установка двухклавишного выключателя", unit:"шт", price:230},
    {id:"s6", name:"Монтаж одноклавишного выключателя", unit:"шт", price:130},
    {id:"s7", name:"Установка проходного выключателя", unit:"шт", price:550},
    {id:"s8", name:"Установка переключателя проходного наружного одноклавишного", unit:"шт", price:350},
    {id:"s9", name:"Установка переключателя проходного наружного двухклавишного", unit:"шт", price:550},
    {id:"s10", name:"Установка переключателя проходного внутреннего одноклавишного", unit:"шт", price:700},
    {id:"s11", name:"Установка переключателя проходного внутреннего двухклавишного", unit:"шт", price:750},
    {id:"s12", name:"Установка регулятора света (диммера)", unit:"шт", price:350},
    {id:"s13", name:"Установка блока выключателей", unit:"шт", price:350},
    {id:"s14", name:"Установка блока выключателей для сантехкабин", unit:"шт", price:840},
    {id:"s15", name:"Замена выключателя", unit:"шт", price:130},
    {id:"s16", name:"Ремонт выключателя", unit:"шт", price:350},
    {id:"s17", name:"Монтаж напольных электрических лючков", unit:"шт", price:300},
    {id:"s18", name:"Демонтаж выключателя", unit:"шт", price:130},
  ]},
  { group:"Светильники", items:[
    {id:"l1", name:"Установка точечного светильника", unit:"шт", price:180},
    {id:"l2", name:"Установка потолочного светильника", unit:"шт", price:150},
    {id:"l3", name:"Установка осветительных приборов Армстронг", unit:"шт", price:550},
    {id:"l4", name:"Установка трековых осветительных устройств", unit:"шт", price:1500},
    {id:"l5", name:"Установка люминесцентных светильников", unit:"шт", price:550},
    {id:"l6", name:"Установка настенных светильников", unit:"шт", price:350},
    {id:"l7", name:"Установка уличных светильников", unit:"шт", price:700},
    {id:"l8", name:"Подключение точечного светильника", unit:"шт", price:150},
    {id:"l9", name:"Установка светодиодных светильников", unit:"шт", price:150},
    {id:"l10", name:"Установка светильников в натяжной потолок", unit:"шт", price:180},
    {id:"l11", name:"Установка светильников для кухни", unit:"шт", price:300},
    {id:"l12", name:"Высверливание отверстия под точечный светильник", unit:"шт", price:350},
    {id:"l13", name:"Замена патрона в светильнике", unit:"шт", price:120},
    {id:"l14", name:"Разборка и сборка светильника", unit:"шт", price:595},
    {id:"l15", name:"Демонтаж светильника", unit:"шт", price:150},
  ]},
  { group:"Люстры", items:[
    {id:"c1", name:"Установка потолочной люстры на анкерах (накладной)", unit:"шт", price:650},
    {id:"c2", name:"Установка потолочной люстры на крючке (подвесной)", unit:"шт", price:650},
    {id:"c3", name:"Установка подвесной люстры", unit:"шт", price:650},
    {id:"c4", name:"Установка крюка простого для подвесной люстры", unit:"шт", price:200},
    {id:"c5", name:"Установка планки для люстры", unit:"шт", price:300},
    {id:"c6", name:"Сборка простой люстры", unit:"шт", price:400},
    {id:"c7", name:"Сборка сложной люстры", unit:"шт", price:650},
    {id:"c8", name:"Монтаж потолочной люстры весом от 5 кг", unit:"шт", price:950},
    {id:"c9", name:"Монтаж потолочной люстры весом от 10 кг", unit:"шт", price:2200},
    {id:"c10", name:"Монтаж потолочной люстры весом от 18 кг", unit:"шт", price:4200},
    {id:"c11", name:"Установка хрустальной люстры", unit:"шт", price:800},
    {id:"c12", name:"Установка светодиодной люстры", unit:"шт", price:800},
    {id:"c13", name:"Установка китайской люстры", unit:"шт", price:650},
    {id:"c14", name:"Установка большой люстры", unit:"шт", price:850},
    {id:"c15", name:"Установка люстры с вентилятором", unit:"шт", price:850},
    {id:"c16", name:"Установка люстры типа «Тарелка»", unit:"шт", price:650},
    {id:"c17", name:"Установка люстры на натяжной потолок", unit:"шт", price:800},
    {id:"c18", name:"Замена люстры", unit:"шт", price:650},
    {id:"c19", name:"Разборка люстры", unit:"шт", price:315},
    {id:"c20", name:"Демонтаж люстры", unit:"шт", price:450},
    {id:"c21", name:"Сборка напольного торшера", unit:"шт", price:450},
    {id:"c22", name:"Замена газовых ламп (ламп дневного света)", unit:"шт", price:180},
  ]},
  { group:"Бытовая техника", items:[
    {id:"b1", name:"Установка бытовой техники", unit:"шт", price:750},
    {id:"b2", name:"Подключение бытовой техники", unit:"шт", price:750},
    {id:"b3", name:"Установка холодильника", unit:"шт", price:550},
    {id:"b4", name:"Установка холодильника с льдогенератором", unit:"шт", price:1400},
    {id:"b5", name:"Подключение холодильника с льдогенератором", unit:"шт", price:550},
    {id:"b6", name:"Установка встраиваемого холодильника", unit:"шт", price:1250},
    {id:"b7", name:"Установка электроплиты", unit:"шт", price:850},
    {id:"b8", name:"Подключение электроплиты", unit:"шт", price:450},
    {id:"b9", name:"Замена электрической плиты", unit:"шт", price:850},
    {id:"b10", name:"Установка электропечи", unit:"шт", price:850},
    {id:"b11", name:"Монтаж встраиваемой микроволновой печи", unit:"шт", price:980},
    {id:"b12", name:"Подключение микроволновой печи", unit:"шт", price:280},
    {id:"b13", name:"Монтаж кронштейна под микроволновую печь", unit:"шт", price:980},
    {id:"b14", name:"Установка сушильной машины", unit:"шт", price:850},
    {id:"b15", name:"Установка сушки для рук", unit:"шт", price:650},
    {id:"b16", name:"Подключение сушки для рук", unit:"шт", price:850},
    {id:"b17", name:"Демонтаж сушки для рук", unit:"шт", price:415},
    {id:"b18", name:"Установка эл. вентилятора", unit:"шт", price:310},
    {id:"b19", name:"Монтаж канального вентилятора", unit:"шт", price:630},
    {id:"b20", name:"Монтаж накладного вентилятора", unit:"шт", price:630},
    {id:"b21", name:"Монтаж бытового вентилятора", unit:"шт", price:400},
    {id:"b22", name:"Демонтаж вентилятора", unit:"шт", price:280},
    {id:"b23", name:"Подключение встраиваемой кофе-машины", unit:"шт", price:750},
    {id:"b24", name:"Подключение измельчителя пищевых отходов", unit:"шт", price:850},
    {id:"b25", name:"Подключение встраиваемых СВЧ, пароварки, винотеки", unit:"шт", price:750},
  ]},
  { group:"Вытяжка, варочная панель, духовой шкаф", items:[
    {id:"h1", name:"Установка вытяжки", unit:"шт", price:850},
    {id:"h2", name:"Подключение вытяжки", unit:"шт", price:350},
    {id:"h3", name:"Демонтаж вытяжки", unit:"шт", price:330},
    {id:"h4", name:"Установка варочной панели (на готовые коммуникации)", unit:"шт", price:850},
    {id:"h5", name:"Установка варочной панели (без коммуникаций)", unit:"шт", price:1050},
    {id:"h6", name:"Установка электрической варочной панели (без выпила)", unit:"шт", price:850},
    {id:"h7", name:"Установка варочной панели и духового шкафа (комплект)", unit:"шт", price:2000},
    {id:"h8", name:"Установка встраиваемого духового шкафа", unit:"шт", price:1150},
    {id:"h9", name:"Замена варочной панели", unit:"шт", price:1150},
    {id:"h10", name:"Подключение варочной панели", unit:"шт", price:350},
    {id:"h11", name:"Выпиливание отверстия под панель в столешнице", unit:"шт", price:500},
    {id:"h12", name:"Демонтаж варочной панели", unit:"шт", price:500},
    {id:"h13", name:"Демонтаж духового шкафа", unit:"шт", price:385},
  ]},
  { group:"Телевизор", items:[
    {id:"t1", name:"Монтаж телевизора", unit:"шт", price:1150},
    {id:"t2", name:"Подключение ЖК-экрана", unit:"шт", price:280},
  ]},
  { group:"УЗО, автоматы, дифавтоматы", items:[
    {id:"a1", name:"Установка однополюсного автомата защиты", unit:"шт", price:200},
    {id:"a2", name:"Монтаж автомата защиты однополюсного", unit:"шт", price:300},
    {id:"a3", name:"Монтаж однополюсного защитного устройства до 32 А", unit:"шт", price:378},
    {id:"a4", name:"Установка двухполюсного автомата защиты", unit:"шт", price:392},
    {id:"a5", name:"Монтаж трехполюсного защитного устройства до 32 А", unit:"шт", price:686},
    {id:"a6", name:"Монтаж трехполюсного защитного устройства свыше 32 А", unit:"шт", price:812},
    {id:"a7", name:"Установка УЗО двухполюсного", unit:"шт", price:350},
    {id:"a8", name:"Установка УЗО четырехполюсного", unit:"шт", price:450},
    {id:"a9", name:"Установка двухполюсного диф. автомата", unit:"шт", price:400},
    {id:"a10", name:"Установка четырехполюсного диф. автомата", unit:"шт", price:450},
    {id:"a11", name:"Установка шины", unit:"шт", price:250},
    {id:"a12", name:"Установка DIN-рейки", unit:"шт", price:350},
    {id:"a13", name:"Монтаж контактора на 380 В", unit:"шт", price:980},
    {id:"a14", name:"Монтаж контактора на 220/380 В", unit:"шт", price:840},
    {id:"a15", name:"Замена вилки на кабеле", unit:"шт", price:168},
    {id:"a16", name:"Замена однополюсного автомата", unit:"шт", price:455},
    {id:"a17", name:"Замена трехполюсного автомата", unit:"шт", price:665},
    {id:"a18", name:"Замена двухполюсного УЗО", unit:"шт", price:840},
    {id:"a19", name:"Замена четырехполюсного УЗО", unit:"шт", price:1015},
    {id:"a20", name:"Замена УЗО", unit:"шт", price:400},
    {id:"a21", name:"Замена защитного устройства", unit:"шт", price:490},
    {id:"a22", name:"Демонтаж устройства защитного отключения", unit:"шт", price:250},
  ]},
  { group:"Электрощиты и сборка", items:[
    {id:"p1", name:"Сборка электрощита", unit:"шт", price:2600},
    {id:"p2", name:"Сборка электрощита (модули УЗО, диф. автоматы)", unit:"шт", price:3000},
    {id:"p3", name:"Сборка распределительного устройства по схеме заказчика", unit:"шт", price:10150},
    {id:"p4", name:"Монтаж электрощита", unit:"шт", price:500},
    {id:"p5", name:"Установка щитка накладного", unit:"шт", price:1100},
    {id:"p6", name:"Установка щитка встраиваемого", unit:"шт", price:1650},
    {id:"p7", name:"Монтаж распределительного щитка на 6 модулей с расключением", unit:"шт", price:3150},
    {id:"p8", name:"Монтаж распределительного щитка на 12 автоматов с расключением", unit:"шт", price:4200},
    {id:"p9", name:"Монтаж распределительного щитка на 18 автоматов с расключением", unit:"шт", price:6300},
    {id:"p10", name:"Монтаж распределительного щитка на 24 автомата с расключением", unit:"шт", price:7980},
    {id:"p11", name:"Монтаж распределительного щитка на 36 автоматов с расключением", unit:"шт", price:9240},
    {id:"p12", name:"Монтаж распределительного щитка на 54 автомата с расключением", unit:"шт", price:11480},
    {id:"p13", name:"Монтаж распределительного щитка на 72 автомата с расключением", unit:"шт", price:17220},
    {id:"p14", name:"Подключение силовой линии в щите (одна фаза)", unit:"шт", price:350},
    {id:"p15", name:"Подключение силовой линии в щите (три фазы)", unit:"шт", price:550},
    {id:"p16", name:"Установка электросчетчика однофазного", unit:"шт", price:1190},
    {id:"p17", name:"Установка электросчетчика трехфазного (без трансформатора)", unit:"шт", price:1400},
    {id:"p18", name:"Замена электросчетчика на столбе/опоре", unit:"шт", price:6860},
    {id:"p19", name:"Демонтаж электросчетчика", unit:"шт", price:490},
    {id:"p20", name:"Демонтаж распределительного щита", unit:"шт", price:966},
    {id:"p21", name:"Переборка распределительного щита", unit:"шт", price:294},
    {id:"p22", name:"Замена вводного рубильника", unit:"шт", price:4550},
    {id:"p23", name:"Замена трансформаторов тока", unit:"шт", price:2380},
    {id:"p24", name:"Замена перемычек от трансформаторов тока до РП", unit:"шт", price:826},
    {id:"p25", name:"Замена перемычек в РУ РЩ", unit:"шт", price:140},
    {id:"p26", name:"Установка шин дополнительных N или РЕ", unit:"шт", price:1610},
    {id:"p27", name:"Установка трансформатора", unit:"шт", price:400},
    {id:"p28", name:"Монтаж стабилизатора лампового", unit:"шт", price:280},
    {id:"p29", name:"Монтаж стабилизатора напряжения", unit:"шт", price:1750},
    {id:"p30", name:"Монтаж реле приоритета", unit:"шт", price:714},
    {id:"p31", name:"Монтаж реле автоматического переключения", unit:"шт", price:714},
    {id:"p32", name:"Подключение телевизионной и телефонной сети к щиту", unit:"шт", price:420},
  ]},
  { group:"Дверные звонки", items:[
    {id:"z1", name:"Установка дверного звонка", unit:"шт", price:250},
    {id:"z2", name:"Замена дверного звонка", unit:"шт", price:250},
    {id:"z3", name:"Установка кнопки звонка", unit:"шт", price:100},
    {id:"z4", name:"Демонтаж дверного звонка", unit:"шт", price:100},
  ]},
  { group:"Электропроводка и кабельные работы", items:[
    {id:"w1", name:"Прокладка кабеля трехпроводного до 4 кв. мм", unit:"пог. м", price:80},
    {id:"w2", name:"Прокладка кабеля трехпроводного до 10 кв. мм", unit:"пог. м", price:100},
    {id:"w3", name:"Прокладка кабеля пятипроводного до 4 кв. мм", unit:"пог. м", price:100},
    {id:"w4", name:"Прокладка кабеля пятипроводного до 10 кв. мм", unit:"пог. м", price:98},
    {id:"w5", name:"Прокладка кабеля пятипроводного до 16 кв. мм", unit:"пог. м", price:98},
    {id:"w6", name:"Прокладка кабеля пятипроводного до 35 кв. мм", unit:"пог. м", price:140},
    {id:"w7", name:"Прокладка кабеля пятипроводного до 50 кв. мм", unit:"пог. м", price:140},
    {id:"w8", name:"Прокладка кабеля пятипроводного до 95 кв. мм", unit:"пог. м", price:160},
    {id:"w9", name:"Прокладка кабеля пятипроводного до 120 кв. мм", unit:"пог. м", price:180},
    {id:"w10", name:"Прокладка провода до 4 кв. мм", unit:"пог. м", price:60},
    {id:"w11", name:"Прокладка провода до 10 кв. мм", unit:"пог. м", price:60},
    {id:"w12", name:"Прокладка провода до 25 кв. мм", unit:"пог. м", price:60},
    {id:"w13", name:"Прокладка провода до 50 кв. мм", unit:"пог. м", price:60},
    {id:"w14", name:"Прокладка провода до 95 кв. мм", unit:"пог. м", price:60},
    {id:"w15", name:"Прокладка провода до 120 кв. мм", unit:"пог. м", price:60},
    {id:"w16", name:"Прокладка кабель-канала до 40 мм", unit:"пог. м", price:60},
    {id:"w17", name:"Прокладка кабель-канала до 60 мм", unit:"пог. м", price:60},
    {id:"w18", name:"Прокладка кабель-канала до 100 мм", unit:"пог. м", price:60},
    {id:"w19", name:"Прокладка электротехнического плинтуса", unit:"пог. м", price:98},
    {id:"w20", name:"Затяжка кабеля в гофрированную трубу", unit:"пог. м", price:20},
    {id:"w21", name:"Прокладка кабеля телефонного", unit:"пог. м", price:120},
    {id:"w22", name:"Прокладка кабеля телевизионного", unit:"пог. м", price:140},
    {id:"w23", name:"Прокладка кабеля в гофре на клипсах", unit:"пог. м", price:180},
    {id:"w24", name:"Прокладка кабеля в коробе, кабель-канале", unit:"пог. м", price:240},
    {id:"w25", name:"Прокладка кабеля на скобах по бетону", unit:"пог. м", price:220},
    {id:"w26", name:"Прокладка кабеля на скобах по кирпичу", unit:"пог. м", price:140},
    {id:"w27", name:"Прокладка кабеля на скобах по гипсу/ГКЛ", unit:"пог. м", price:140},
    {id:"w28", name:"Прокладка кабеля бронированного", unit:"пог. м", price:740},
    {id:"w29", name:"Прокладка короба под кабель по потолку", unit:"пог. м", price:260},
    {id:"w30", name:"Прокладка короба под кабель по бетону", unit:"пог. м", price:180},
    {id:"w31", name:"Прокладка короба под кабель по кирпичу", unit:"пог. м", price:150},
    {id:"w32", name:"Прокладка короба под кабель на гипсе и ГКЛ", unit:"пог. м", price:100},
    {id:"w33", name:"Протяжка гофры с кабелем в подвесном потолке", unit:"пог. м", price:190},
    {id:"w34", name:"Протяжка гофры с кабелем в стяжке", unit:"пог. м", price:400},
    {id:"w35", name:"Протяжка кабеля в трубах (в стяжке)", unit:"пог. м", price:480},
    {id:"w36", name:"Протяжка гофры с кабелем в штробе, плинтусе, кабель-канале", unit:"пог. м", price:120},
    {id:"w37", name:"Замена проводки в квартире", unit:"пог. м", price:300},
    {id:"w38", name:"Штробление стен", unit:"пог. м", price:180},
    {id:"w39", name:"Демонтаж проводки", unit:"пог. м", price:60},
    {id:"w40", name:"Поиск обрыва эл. цепи", unit:"шт", price:800},
    {id:"w41", name:"Устранение короткого замыкания", unit:"шт", price:390},
    {id:"w42", name:"Прозвонка кабеля между точками", unit:"шт", price:80},
  ]},
  { group:"Тёплый пол", items:[
    {id:"f1", name:"Монтаж теплого пола", unit:"пог. м", price:450},
    {id:"f2", name:"Монтаж электрических теплых полов", unit:"м²", price:450},
    {id:"f3", name:"Укладка теплого пола под плитку", unit:"м²", price:450},
    {id:"f4", name:"Укладка теплого пола под ламинат", unit:"м²", price:650},
    {id:"f5", name:"Укладка пленочного теплого пола под ламинат", unit:"м²", price:650},
    {id:"f6", name:"Монтаж пленочного теплого пола", unit:"м²", price:450},
    {id:"f7", name:"Монтаж инфракрасного теплого пола под ламинат", unit:"м²", price:280},
    {id:"f8", name:"Установка матов теплого пола под линолеум", unit:"м²", price:550},
    {id:"f9", name:"Устройство водяного теплого пола", unit:"м²", price:200},
    {id:"f10", name:"Монтаж смесительного узла водяного теплого пола", unit:"м²", price:1600},
    {id:"f11", name:"Подключение теплого пола", unit:"м²", price:450},
    {id:"f12", name:"Ремонт теплого пола", unit:"м²", price:550},
    {id:"f13", name:"Замена теплого пола", unit:"м²", price:450},
    {id:"f14", name:"Демонтаж теплого пола", unit:"м²", price:180},
    {id:"f15", name:"Замена датчика теплого пола", unit:"шт", price:450},
    {id:"f16", name:"Монтаж терморегулятора с датчиком", unit:"шт", price:500},
    {id:"f17", name:"Монтаж терморегулятора", unit:"шт", price:250},
    {id:"f18", name:"Ремонт терморегулятора теплого пола", unit:"м²", price:550},
    {id:"f19", name:"Установка датчика движения", unit:"шт", price:700},
  ]},
  { group:"Бра", items:[
    {id:"br1", name:"Установка бра", unit:"шт", price:350},
    {id:"br2", name:"Замена бра", unit:"шт", price:350},
    {id:"br3", name:"Демонтаж бра", unit:"шт", price:180},
  ]},
  { group:"Замена ламп и элементов светильников", items:[
    {id:"e1", name:"Замена ламп накаливания", unit:"шт", price:150},
    {id:"e2", name:"Замена энергосберегающей лампы", unit:"шт", price:100},
    {id:"e3", name:"Замена люминесцентных ламп на светодиодные", unit:"шт", price:150},
    {id:"e4", name:"Замена светодиодной лампы", unit:"шт", price:150},
    {id:"e5", name:"Замена галогенной лампы", unit:"шт", price:100},
    {id:"e6", name:"Замена кнопки, выключателя (бра, торшера)", unit:"шт", price:294},
    {id:"e7", name:"Замена патрона нестандартного", unit:"шт", price:280},
    {id:"e8", name:"Замена ПРА (пускорегулирующий аппарат)", unit:"шт", price:455},
    {id:"e9", name:"Замена проводки в люстре, бра", unit:"шт", price:385},
    {id:"e10", name:"Замена проводки в торшере", unit:"шт", price:455},
    {id:"e11", name:"Замена проводки в люминесцентном светильнике", unit:"шт", price:560},
    {id:"e12", name:"Замена трансформатора люстры, светильника", unit:"шт", price:490},
    {id:"e13", name:"Замена трансформатора люстры круглого", unit:"шт", price:896},
    {id:"e14", name:"Замена диммера-регулятора света", unit:"шт", price:455},
    {id:"e15", name:"Замена сетевого шнура", unit:"шт", price:210},
    {id:"e16", name:"Замена гнезда для стартеров", unit:"шт", price:224},
    {id:"e17", name:"Замена стартеров", unit:"шт", price:140},
    {id:"e18", name:"Замена дросселя", unit:"шт", price:490},
    {id:"e19", name:"Замена плафонов", unit:"шт", price:140},
    {id:"e20", name:"Зачистка контактов", unit:"шт", price:150},
    {id:"e21", name:"Пайка контактов", unit:"объем", price:200},
    {id:"e22", name:"Пайка соединения светодиодной ленты", unit:"шт", price:150},
    {id:"e23", name:"Прочистка рожка от обгоревшей проводки", unit:"шт", price:280},
    {id:"e24", name:"Демонтаж ламп", unit:"шт", price:80},
  ]},
  { group:"Прочие услуги", items:[
    {id:"o1", name:"Ремонт электрики", unit:"шт", price:80},
    {id:"o2", name:"Устранение обрыва цепи и короткого замыкания", unit:"—", price:1750},
    {id:"o3", name:"Обеспечение доступа к месту обрыва цепи или КЗ", unit:"—", price:525},
    {id:"o4", name:"Работы под напряжением 380 В", unit:"—", price:2100},
    {id:"o5", name:"Работы под напряжением 220 В", unit:"—", price:1050},
    {id:"o6", name:"Поиск КЗ или обрыва электроцепи с приборами (2500 р/час + 900 р каждый последующий)", unit:"—", price:1750},
    {id:"o7", name:"Вызов электрика", unit:"—", price:0},
    {id:"o8", name:"Диагностика (при оказании услуг)", unit:"—", price:0},
    {id:"o9", name:"Диагностика (в случае отказа)", unit:"—", price:1000},
    {id:"o10", name:"Выезд мастера в магазин", unit:"выезд", price:1000},
    {id:"o11", name:"Выезд мастера", unit:"—", price:0},
    {id:"o12", name:"Минимальный заказ", unit:"—", price:2500},
  ]},
  { group:"Электрика под ключ", items:[
    {id:"k1", name:"Однокомнатная квартира (до 35 м²; 14 электроточек; бокс до 8 автоматов)", unit:"—", price:13500},
    {id:"k2", name:"Двухкомнатная квартира (до 45 м²; 16 электроточек; бокс до 10 автоматов)", unit:"—", price:17000},
    {id:"k3", name:"Трехкомнатная квартира (до 60 м²; 22 электроточки; бокс до 12 автоматов)", unit:"—", price:24000},
    {id:"k4", name:"Дом площадью до 70 м² (22 электроточки; бокс до 14 автоматов)", unit:"—", price:29000},
    {id:"k5", name:"Дом площадью до 110 м² (45 электроточек; бокс до 18 автоматов)", unit:"—", price:46000},
    {id:"k6", name:"Дом площадью до 150 м² (60 электроточек; бокс до 24 автоматов)", unit:"—", price:72000},
  ]},
];

/* ================== КОНСТАНТЫ ХРАНИЛИЩА ================== */
const LS_PRICES_CACHE = "elcalc.prices.cache.v2";
const LS_CART         = "elcalc.cart.v1";
const LS_GH             = "elcalc.github.settings.v1";
const GH_FILE_PATH    = "data/prices.json";

/* ================== ХРАНИЛИЩЕ ================== */
function deepClone(o){ return JSON.parse(JSON.stringify(o)); }

function loadGithubSettings(){
  try{ return JSON.parse(localStorage.getItem(LS_GH) || "{}"); }
  catch(e){ return {}; }
}
function saveGithubSettings(s){
  localStorage.setItem(LS_GH, JSON.stringify(s));
}

/* Начальные цены: из кэша localStorage, иначе из DEFAULT_PRICES.
   После загрузки страницы попытаемся подтянуть data/prices.json с сервера. */
function applyPriceMap(map){
  return DEFAULT_PRICES.map(g => ({
    ...g,
    items: g.items.map(it => ({...it, price: (map && map[it.id] != null) ? map[it.id] : it.price}))
  }));
}

function loadPricesFromCache(){
  try{
    const raw = localStorage.getItem(LS_PRICES_CACHE);
    if(!raw) return deepClone(DEFAULT_PRICES);
    return applyPriceMap(JSON.parse(raw));
  }catch(e){ return deepClone(DEFAULT_PRICES); }
}
function savePricesToCache(){
  const map = {};
  PRICES.forEach(g => g.items.forEach(it => map[it.id] = it.price));
  localStorage.setItem(LS_PRICES_CACHE, JSON.stringify(map));
}
function loadCart(){
  try{ return JSON.parse(localStorage.getItem(LS_CART) || "{}"); }catch(e){ return {}; }
}
function saveCart(){ localStorage.setItem(LS_CART, JSON.stringify(CART)); }

/* ================== СОСТОЯНИЕ ================== */
let PRICES = loadPricesFromCache();
let CART   = loadCart();
let showPrices = true;
let filter = "";

/* ================== DOM ================== */
const $ = sel => document.querySelector(sel);
const priceListEl = $("#priceList");
const cartEl = $("#cart");
const totalEl = $("#total");
const ghStatusEl = $("#ghStatus");

function fmt(n){ return new Intl.NumberFormat("ru-RU").format(Math.round(n)); }
function toast(msg){
  const t = $("#toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(()=>t.classList.remove("show"), 1800);
}
function setGhStatus(text, ok){
  ghStatusEl.textContent = text || "";
  ghStatusEl.style.color = ok === false ? "var(--danger)" : (ok === true ? "var(--ok)" : "var(--muted)");
}

/* ================== РЕНДЕР ПРАЙСА ================== */
function renderPrices(){
  const q = filter.trim().toLowerCase();
  let html = "";
  PRICES.forEach(g => {
    const items = g.items.filter(it => !q || it.name.toLowerCase().includes(q));
    if(!items.length) return;
    html += `<div class="group-title">${g.group}</div>`;
    items.forEach(it => {
      const c = CART[it.id] || {};
      const qty = c.qty ?? 0;
      const len = c.len ?? "";
      const isLine = (it.unit === "пог. м" || it.unit === "м²");
      const canAdd = qty > 0 && (!isLine || (len !== "" && +len > 0));
      html += `
        <div class="row" data-id="${it.id}">
          <div class="name">${it.name} <span class="badge">${it.unit}</span></div>
          <div><label>Кол-во</label><input type="number" min="0" step="1" class="qty" value="${qty}"></div>
          <div><label>${isLine ? "Длина" : "—"}</label><input type="number" min="0" step="0.1" class="len" value="${len}" ${isLine ? "" : "disabled"}></div>
          <div><label>Цена, ₽</label><input type="number" min="0" step="1" class="price price-edit" value="${it.price}"></div>
          <div><button class="primary add" title="Добавить в смету" ${canAdd ? "" : "disabled"}>+</button></div>
        </div>`;
    });
  });
  priceListEl.innerHTML = html || `<div class="empty">Ничего не найдено</div>`;

  priceListEl.querySelectorAll(".row").forEach(row => {
    const id = row.dataset.id;
    const it = findItem(id);
    const qtyI = row.querySelector(".qty");
    const lenI = row.querySelector(".len");
    const priceI = row.querySelector(".price");
    const addB = row.querySelector(".add");
    const isLine = (it.unit === "пог. м" || it.unit === "м²");

    const refreshAdd = () => {
      const q = +qtyI.value || 0;
      const l = lenI.value === "" ? 0 : +lenI.value;
      addB.disabled = !(q > 0 && (!isLine || l > 0));
    };

    qtyI.addEventListener("input", () => {
      CART[id] = {...(CART[id]||{}), qty: +qtyI.value || 0};
      if(!CART[id].qty) delete CART[id].qty;
      saveCart(); refreshAdd(); renderCart();
    });
    if(isLine){
      lenI.addEventListener("input", () => {
        CART[id] = {...(CART[id]||{}), len: lenI.value === "" ? undefined : +lenI.value};
        if(CART[id].len === undefined) delete CART[id].len;
        saveCart(); refreshAdd(); renderCart();
      });
    }
    priceI.addEventListener("input", () => {
      it.price = +priceI.value || 0;
      savePricesToCache(); renderCart();
    });
    addB.addEventListener("click", () => { toast("Позиция учтена в смете"); renderCart(); });
    refreshAdd();
  });
}

function findItem(id){
  for(const g of PRICES) for(const it of g.items) if(it.id === id) return it;
  return null;
}

/* ================== РЕНДЕР СМЕТЫ ================== */
function calcLine(it){
  const c = CART[it.id] || {};
  const qty = +c.qty || 0;
  if(qty <= 0) return 0;
  const isLine = (it.unit === "пог. м" || it.unit === "м²");
  const len = isLine ? (+c.len || 0) : 1;
  if(isLine && len <= 0) return 0;
  return qty * len * it.price;
}

function renderCart(){
  const lines = [];
  let total = 0;
  PRICES.forEach(g => g.items.forEach(it => {
    const sum = calcLine(it);
    if(sum > 0){
      const c = CART[it.id];
      const isLine = (it.unit === "пог. м" || it.unit === "м²");
      const qty = c.qty;
      const len = isLine ? c.len : null;
      const qtyText = isLine ? `${qty} × ${len} ${it.unit}` : `${qty} ${it.unit}`;
      lines.push({it, sum, qtyText});
      total += sum;
    }
  }));

  if(!lines.length){
    cartEl.innerHTML = `<div class="empty">Смета пуста. Укажите количество в прайсе.</div>`;
  }else{
    cartEl.innerHTML = lines.map(({it, sum, qtyText}) => `
      <div class="cart-line">
        <div>
          <div>${it.name}</div>
          <div class="qty">${qtyText} × ${fmt(it.price)} ₽</div>
        </div>
        <div style="display:flex;align-items:center;gap:6px">
          <span class="price">${fmt(sum)} ₽</span>
          <button title="Удалить" data-remove="${it.id}">×</button>
        </div>
      </div>`).join("");
    cartEl.querySelectorAll("[data-remove]").forEach(b => {
      b.addEventListener("click", () => {
        const id = b.dataset.remove;
        if(CART[id]){ delete CART[id].qty; delete CART[id].len; if(!Object.keys(CART[id]).length) delete CART[id]; }
        saveCart(); renderPrices(); renderCart();
      });
    });
  }
  totalEl.textContent = fmt(total) + " ₽";
}

/* ================== GITHUB API ================== */
function getGhConf(){
  return loadGithubSettings();
}
function ghHeaders(token){
  return {
    "Authorization": `Bearer ${token}`,
    "Accept": "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28"
  };
}
function b64EncodeUtf8(str){
  return btoa(unescape(encodeURIComponent(str)));
}
function b64DecodeUtf8(b64){
  return decodeURIComponent(escape(atob(b64.replace(/\s/g, ""))));
}

/* Получить файл: возвращает {content, sha} или null если 404 */
async function ghGetFile(conf){
  const url = `https://api.github.com/repos/${conf.repo}/contents/${GH_FILE_PATH}?ref=${encodeURIComponent(conf.branch || "main")}`;
  const res = await fetch(url, {headers: ghHeaders(conf.token)});
  if(res.status === 404) return null;
  if(!res.ok){
    const t = await res.text();
    throw new Error(`GET ${res.status}: ${t}`);
  }
  const data = await res.json();
  return { content: b64DecodeUtf8(data.content), sha: data.sha };
}

/* Записать файл: create или update (нужен sha для update) */
async function ghPutFile(conf, contentStr, sha){
  const url = `https://api.github.com/repos/${conf.repo}/contents/${GH_FILE_PATH}`;
  const body = {
    message: `Update prices ${new Date().toISOString()}`,
    content: b64EncodeUtf8(contentStr),
    branch: conf.branch || "main"
  };
  if(sha) body.sha = sha;
  const res = await fetch(url, {
    method: "PUT",
    headers: {...ghHeaders(conf.token), "Content-Type": "application/json"},
    body: JSON.stringify(body)
  });
  if(!res.ok){
    const t = await res.text();
    throw new Error(`PUT ${res.status}: ${t}`);
  }
  return res.json();
}

async function savePricesToGithub(){
  const conf = getGhConf();
  if(!conf.repo || !conf.token){
    alert("Сначала заполните репозиторий и токен в блоке «GitHub: доступ и данные» и сохраните настройки.");
    return;
  }
  const btn = $("#btnSaveGithub");
  btn.disabled = true;
  setGhStatus("Сохраняю в GitHub…");
  try{
    // свежий sha (файл мог измениться)
    let sha = null;
    try{
      const cur = await ghGetFile(conf);
      sha = cur ? cur.sha : null;
    }catch(e){ /* если файла нет — sha останется null, create */ }

    const map = {};
    PRICES.forEach(g => g.items.forEach(it => map[it.id] = it.price));
    const json = JSON.stringify(map, null, 2);
    await ghPutFile(conf, json, sha);
    savePricesToCache();
    setGhStatus("Сохранено в GitHub ✓", true);
    toast("Цены сохранены в GitHub");
  }catch(e){
    console.error(e);
    setGhStatus("Ошибка: " + e.message, false);
    alert("Не удалось сохранить в GitHub:\n" + e.message);
  }finally{
    btn.disabled = false;
  }
}

async function loadPricesFromGithub(){
  const conf = getGhConf();
  if(!conf.repo){
    alert("Укажите репозиторий (owner/repo) в настройках GitHub.");
    return;
  }
  setGhStatus("Загружаю цены из GitHub…");
  try{
    const url = `https://raw.githubusercontent.com/${conf.repo}/${encodeURIComponent(conf.branch || "main")}/${GH_FILE_PATH}?t=${Date.now()}`;
    const res = await fetch(url, {cache: "no-store"});
    if(!res.ok) throw new Error(`HTTP ${res.status}`);
    const map = await res.json();
    PRICES = applyPriceMap(map);
    savePricesToCache();
    renderPrices(); renderCart();
    setGhStatus("Цены загружены из GitHub ✓", true);
    toast("Цены загружены из GitHub");
  }catch(e){
    console.error(e);
    setGhStatus("Ошибка загрузки: " + e.message, false);
  }
}

/* ================== ТУЛБАР ================== */
$("#search").addEventListener("input", e => { filter = e.target.value; renderPrices(); });

$("#btnTogglePrices").addEventListener("click", () => {
  showPrices = !showPrices;
  priceListEl.querySelectorAll(".price").forEach(el => el.style.visibility = showPrices ? "visible" : "hidden");
});

$("#btnResetPrices").addEventListener("click", () => {
  if(!confirm("Сбросить все цены к исходным (встроенным)? В GitHub ничего не запишется, пока не нажмёте «Сохранить в GitHub».")) return;
  PRICES = deepClone(DEFAULT_PRICES);
  savePricesToCache(); renderPrices(); renderCart();
  toast("Цены сброшены локально");
});

$("#btnClearCart").addEventListener("click", () => {
  if(!confirm("Очистить смету?")) return;
  CART = {}; saveCart(); renderPrices(); renderCart();
  toast("Смета очищена");
});

$("#btnCopy").addEventListener("click", async () => {
  const text = buildText();
  try{
    await navigator.clipboard.writeText(text);
    toast("Смета скопирована");
  }catch(e){
    const ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand("copy"); ta.remove();
    toast("Смета скопирована");
  }
});

$("#btnPrint").addEventListener("click", () => {
  const w = window.open("", "_blank");
  w.document.write(`<pre style="font:14px/1.5 monospace;white-space:pre-wrap">${escapeHtml(buildText())}</pre>`);
  w.document.close(); w.focus(); w.print();
});

function buildText(){
  const lines = ["СМЕТА НА ЭЛЕКТРОМОНТАЖНЫЕ РАБОТЫ", "=".repeat(50)];
  let total = 0;
  PRICES.forEach(g => g.items.forEach(it => {
    const sum = calcLine(it);
    if(sum > 0){
      const c = CART[it.id];
      const isLine = (it.unit === "пог. м" || it.unit === "м²");
      const qty = isLine ? `${c.qty} × ${c.len} ${it.unit}` : `${c.qty} ${it.unit}`;
      lines.push(it.name);
      lines.push(`   ${qty} × ${fmt(it.price)} ₽ = ${fmt(sum)} ₽`);
      total += sum;
    }
  }));
  lines.push("-".repeat(50));
  lines.push(`ИТОГО: ${fmt(total)} ₽`);
  return lines.join("\n");
}
function escapeHtml(s){ return s.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }

/* ================== GitHub настройки UI ================== */
function fillGhInputs(){
  const s = getGhConf();
  if(s.repo)   $("#ghRepo").value   = s.repo;
  if(s.branch) $("#ghBranch").value = s.branch;
  if(s.token)  $("#ghToken").value  = s.token;
  if(s.repo)   setGhStatus(`Репозиторий: ${s.repo} @ ${s.branch || "main"}`);
}

$("#btnSaveGhSettings").addEventListener("click", () => {
  const repo = $("#ghRepo").value.trim();
  const branch = ($("#ghBranch").value.trim() || "main");
  const token = $("#ghToken").value.trim();
  if(!repo.includes("/")){ alert("Укажите репозиторий в формате owner/repo"); return; }
  saveGithubSettings({repo, branch, token});
  setGhStatus(`Настройки сохранены: ${repo} @ ${branch}`, true);
  toast("Настройки GitHub сохранены");
});

$("#btnSaveGithub").addEventListener("click", savePricesToGithub);
$("#btnLoadGithub").addEventListener("click", loadPricesFromGithub);

/* ================== ЭКСПОРТ / ИМПОРТ ФАЙЛОВ ================== */
function download(name, obj){
  const blob = new Blob([JSON.stringify(obj, null, 2)], {type:"application/json"});
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name; a.click();
  URL.revokeObjectURL(a.href);
}
$("#btnExportPrices").addEventListener("click", () => {
  const map = {}; PRICES.forEach(g => g.items.forEach(it => map[it.id] = it.price));
  download("prices.json", map);
});
$("#btnExportCart").addEventListener("click", () => download("cart.json", CART));

$("#filePrices").addEventListener("change", e => {
  const f = e.target.files[0]; if(!f) return;
  const r = new FileReader();
  r.onload = () => {
    try{
      const map = JSON.parse(r.result);
      PRICES = applyPriceMap(map);
      savePricesToCache(); renderPrices(); renderCart();
      toast("Цены импортированы");
    }catch(err){ alert("Ошибка чтения файла цен"); }
  };
  r.readAsText(f);
});

$("#fileCart").addEventListener("change", e => {
  const f = e.target.files[0]; if(!f) return;
  const r = new FileReader();
  r.onload = () => {
    try{
      CART = JSON.parse(r.result) || {};
      saveCart(); renderPrices(); renderCart();
      toast("Смета импортирована");
    }catch(err){ alert("Ошибка чтения файла сметы"); }
  };
  r.readAsText(f);
});

/* ================== СТАРТ ================== */
fillGhInputs();
renderPrices();
renderCart();

/* При старте попытаемся подтянуть общий data/prices.json (без токена, публичное чтение).
   Если не удалось — работаем на кэше/localStorage. */
(async () => {
  try{
    const conf = getGhConf();
    if(conf.repo){
      await loadPricesFromGithub();
    }else{
      // если репозиторий не настроен, пробуем относительный путь (когда сайт и data в одном репо)
      const res = await fetch(`${GH_FILE_PATH}?t=${Date.now()}`, {cache:"no-store"});
      if(res.ok){
        const map = await res.json();
        PRICES = applyPriceMap(map);
        savePricesToCache();
        renderPrices(); renderCart();
        setGhStatus("Цены загружены из data/prices.json ✓", true);
      }
    }
  }catch(e){
    console.warn("Не удалось загрузить data/prices.json:", e);
  }
})();