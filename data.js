const CH=[["Awakening","Диагностика, база грамматики, снятие страха речи","Present & Past tenses|Articles|Daily routine|Home and city"],
["Finding My Voice","Speaking Part 1–2, словарь, скорость чтения","Present Perfect|Conditionals 0–1|Hobbies and travel|Writing structure"],
["Beyond the Barrier","B2, академическая лексика, аргументация","Passive voice|Relative clauses|Education|Environment"],
["Academic Explorer","Writing Task 1–2, Part 3, архитектурный английский","Charts and maps|Linking words|Presenting a project|University lectures"],
["The Final Challenge","IELTS на время, стратегии, пробники","Timed Reading|Timed Listening|Essay under time|Weak areas"],
["Gateway to Toronto","Реалистичные пробники и оценка готовности","Full mock test|Hard topics review|Fluency|Exam calm"]];
const PLAN={1:[["Grammar",15],["Speaking",20],["Listening",15],["Vocabulary",10]],2:[["Reading",20],["Writing",20],["Speaking",10],["Vocabulary",10]],3:[["Listening",20],["Speaking",20],["Grammar",10],["Vocabulary",10]],4:[["Writing",25],["Reading",15],["Speaking",10],["Vocabulary",10]],5:[["Challenge",30],["Speaking",15],["Mistakes",10],["Vocabulary",5]]};
// [вопрос, верный ответ, неверный, неверный, объяснение]
const Q={Grammar:[
["She ___ to work every day.","goes","go","going","Present Simple: he/she/it + s."],
["I ___ in Astana since 2020.","have lived","live","am living","since + Present Perfect."],
["Yesterday we ___ the site.","visited","visit","have visited","Законченное время → Past Simple."],
["If it rains, we ___ indoors.","will stay","stayed","would stay","First conditional."],
["The tower ___ in 1976.","was completed","completed","has completing","Passive: was + V3."],
["She is ___ architect.","an","a","—","an перед гласным звуком."],
["The city ___ I was born is small.","where","which","who","where — о месте."],
["If I ___ more time, I would travel.","had","have","will have","Second conditional."],
["There isn't ___ information.","much","many","a few","information неисчисляемое."],
["He suggested ___ the plan.","revising","to revise","revise","suggest + -ing."]],
Vocabulary:[
["facade","фасад","фундамент","перекрытие","The glass facade reflects the sky."],
["sustainable","экологически устойчивый","временный","дорогой","sustainable design"],
["significant","значительный","похожий","скрытый","a significant increase"],
["to renovate","реконструировать, обновить","сносить","арендовать","We renovated the flat."],
["decline","снижение","рост","пик","a sharp decline"],
["furthermore","более того","однако","например","Связка для эссе."],
["urban","городской","сельский","прибрежный","urban planning"],
["to assess","оценивать","назначать","помогать","to assess the impact"],
["affordable","доступный по цене","роскошный","обязательный","affordable housing"],
["feasibility","осуществимость","прочность","гибкость","a feasibility study"]]};
const L=[["Hello, I'd like to book a study room for Thursday at half past two. There will be five of us, and we need a projector.",[["Day?","Thursday","Tuesday","Friday"],["Time?","2:30","3:30","2:00"],["People?","5","9","4"]]],
["Welcome to the campus tour. The library is opposite the main hall. It opens at eight and closes at ten in the evening. Food is not allowed, but you can bring water.",[["The library is…","opposite the main hall","behind the cafe","next to the gym"],["It closes at…","10 pm","8 pm","9 pm"],["Allowed:","water","snacks","coffee and food"]]],
["Today's lecture is about green roofs. They reduce heat in summer and absorb rainwater. However, they are heavier than ordinary roofs, so the structure must be checked first.",[["Topic?","green roofs","glass walls","solar cars"],["One benefit:","absorbs rainwater","costs nothing","weighs less"],["Must be checked:","the structure","the windows","the garden"]]]];
const R=[["Toronto is one of the most multicultural cities in the world. Almost half of its residents were born outside Canada. The city has many neighbourhoods, each with its own shops, food and festivals. Public transport is widely used, although many commuters complain that it is crowded.",[["Born outside Canada:","almost half","a few","nearly all"],["Neighbourhoods are…","distinct from one another","identical","mostly empty"],["Transport is criticised for being…","crowded","free","unused"]]],
["Adaptive reuse means giving an old building a new function instead of demolishing it. It saves materials and preserves local identity. Yet it can be challenging: older structures may not meet modern safety codes, and hidden damage often appears only after work begins, which raises costs.",[["Adaptive reuse is…","a new use for an old building","full demolition","a new safety code"],["A benefit:","saves materials","always cheaper","needs no checks"],["Costs rise because of…","damage found late","local identity","new residents"]]]];
const SP=["Part 1: Do you work or study? What do you like about it?","Part 1: Describe your home town.","Part 1: What do you do in your free time?","Part 2: Describe a building you admire. Say where it is, what it looks like, and why you like it.","Part 2: Describe a place you want to visit. Say where, why, and what you would do there.","Part 3: Should cities protect old buildings? Why?","Part 3: How will homes change in the future?","Architect: Present a project you have worked on: site, idea, materials."];
const WR=["Task 2: Some people think old buildings should be replaced with modern ones. To what extent do you agree or disagree? (250+ words)","Task 2: Many students study abroad. Do the advantages outweigh the disadvantages? (250+ words)","Task 1: Commuters in a city (%) in 2010 and 2025: car 55→38; bus 25→30; bicycle 5→17; walking 15→15. Summarise the main features. (150+ words)","Task 1: A town in 2000 had farmland north of a river; today it has housing, a school and a bridge. Describe the changes. (150+ words)","Warm-up: Describe your typical day. (80+ words)"];
