let count = 0
 let exploredStates =[]
 let history = []

const regions = {
    "benue": "north-central",
    "kogi": "north-central",
    "kwara": "north-central",
    "nasarawa": "north-central",
    "niger": "north-central",
    "plateau": "north-central",
    "abuja": "north-central",
    "adamawa": "north-east",
    "bauchi": "north-east",
    "borno": "north-east",
    "gombe": "north-east",
    "taraba": "north-east",
    "yobe": "north-east",
    "jigawa": "north-west",
    "kaduna": "north-west",
    "kano": "north-west",
    "katsina": "north-west",
    "kebbi": "north-west",
    "sokoto": "north-west",
    "zamfara": "north-west",
    "abia": "south-east",
    "anambra": "south-east",
    "ebonyi": "south-east",
    "enugu": "south-east",
    "imo": "south-east",
    "akwa ibom": "south-south",
    "bayelsa": "south-south",
    "cross river": "south-south",
    "delta": "south-south",
    "edo": "south-south",
    "river": "south-south",
    "ekiti": "south-west",
    "lagos": "south-west",
    "ogun": "south-west",
    "ondo": "south-west",
    "osun": "south-west",
    "oyo": "south-west",
}

function calc() {
    let state = document.getElementById("state").value.toLowerCase().trim()

    if (state === ""){
        document.getElementById("screen").value = "please type a state first!"
        return
    }
   
    if (!exploredStates.includes(state)) {
        exploredStates.push(state)
        count = count + 1
        document.getElementById("counter").textContent = count
    }

    history.push(state)

    if (history.length > 3) {
        history.shift()
    }

    let historyList = document.getElementById("history")
    historyList.innerHTML =""

    for (let i = 0; i < history.length; i++) {
        historyList.innerHTML += "<li>" + history[i] + "</li>"
    }

    let region = regions[state]
    document.getElementById("left").className = region

    const facts = {
        "kano" :["One of the oldest continuously inhabited cities in West Africa, Kano was a major trans-Saharan trade hub dealing in gold, leather, and salt. The famous Kano dye pits have been used for centuries. Today, it remains a commercial powerhouse in northern Nigeria.", 
             "Kano city has been an important center for trade and Islamic scholarship for hundreds of years.",
             "The ancient Kano city walls are among the most famous historical structures in Nigeria.",
             "The state has one of the largest commercial markets in West Africa, attracting traders from many countries."
            ],

        "kaduna" :["Created in 1967, Kaduna became a political and military center, hosting key institutions like the Nigerian Defence Academy. It’s also one of Nigeria’s most industrialized northern states, with textiles, petrochemicals, and manufacturing.", 
             "Kaduna city once served as the capital of Northern Nigeria during the colonial period.",
             "The state is a major industrial center with factories involved in textiles, manufacturing, and agriculture.",
             "The Kaduna River, from which the state gets its name, flows through the region and supports farming activities."
            ],

        "katsina" :["Historically tied to Islamic scholarship and trade, Katsina was part of the Hausa city-states. It is known for its ancient walls and as a center of learning dating back centuries.", 
             "Katsina State was created in 1987 from Kaduna State and is located in northwestern Nigeria.",
             "The state shares a border with the Republic of Niger, encouraging regional commerce.",
             "Former Nigerian President Muhammadu Buhari is from Katsina State."
            ],

        "kebbi" :["Best known for the Argungu Fishing Festival, a centuries-old cultural event that attracts global attention. Kebbi also plays a key role in rice production under Nigeria’s agricultural revival programs.",
             "Birnin Kebbi, the state capital, serves as the administrative and commercial center.",
             "Rice farming is a major economic activity, making Kebbi one of Nigeria’s leading rice producers.",
             "The state has strong historical connections to the old Kebbi Kingdom and traditional Hausa culture."
            ],

        "sokoto" :["Founded as the capital of the Sokoto Caliphate by Usman dan Fodio, it remains a major spiritual center for Muslims in Nigeria. The Sultan of Sokoto is one of the most influential traditional rulers in West Africa.", 
             "Sokoto State is historically famous as the center of the Sokoto Caliphate established in the 19th century.",
             "Sokoto city, the state capital, is an important center for Islamic learning and culture.",
             "Sokoto is located in the far northwest of Nigeria and experiences a hot semi-arid climate."
            ],

        "jigawa" :["A relatively newer state (created in 1991), Jigawa is heavily agrarian. It’s known for large-scale farming of millet, sesame, and groundnuts, and has been pushing irrigation projects due to its semi-arid climate.", 
             "Jigawa State was created in 1991 from Kano State and is located in northwestern Nigeria.",
             "The Hadejia Wetlands, partly located in the state, are important for fishing, farming, and bird migration.",
             "Jigawa shares an international border with the Republic of Niger, which supports cross-border trade."
            ],

        "zamfara" :["Rich in natural resources, especially gold, Zamfara has attracted artisanal mining.", 
             "Zamfara State was created in 1996 and is located in northwestern Nigeria.",
             "Farming activities such as millet, sorghum, and groundnut cultivation are common.",
             "Zamfara has a rich Hausa-Fulani cultural heritage reflected in its traditions, clothing, and festivals."
            ],

        "borno" :["Once the center of the powerful Kanem-Bornu Empire, Borno has a deep Islamic and trans-Saharan history. Its capital, Maiduguri, has long been a key cultural and trading center in the Sahel.", 
             "Maiduguri, the state capital, is one of the largest cities in northeastern Nigeria and has long served as a major trade center.",
             "Borno is one of the largest states in Nigeria by land area and has significant desert and semi-arid regions.",
             "The state has rich Islamic scholarship traditions and has historically been an important center for learning in West Africa."
            ],

        "adamawa" :["Named after Modibo Adama, a Fulani leader, the state features diverse landscapes from river valleys to mountains. The Mambilla Plateau offers one of the coolest climates in Nigeria.", 
             "Adamawa State was created in 1991 after the division of Gongola State. It is located in northeastern Nigeria and shares an international border with Cameroon.",
             "The state capital, Yola, is one of the oldest cities in northern Nigeria and has a long history connected to the Fulani Empire.",
             "Adamawa is known for its beautiful natural landscapes, including mountains, valleys, and parts of the Mandara Mountain range."
            ],

        "yobe" :["Known for its desert-like terrain and resilience, Yobe is one of Nigeria’s driest states. It plays an important role in livestock and agricultural production suited to arid climates.", 
             "Parts of the Chad Basin, known for fishing and irrigation farming, are located in Yobe State.",
             "The state lies within the semi-arid region of northeastern Nigeria.",
             "Damaturu, the state capital, has grown rapidly as an administrative center."
            ],

        "gombe" :["Nicknamed the “Jewel in the Savannah,” Gombe is centrally located in the northeast and serves as a commercial link between northern and eastern Nigeria.", 
             "Gombe State was created in 1996 from Bauchi State and is located in northeastern Nigeria.",
             "The state capital, Gombe city, is an important trade and transportation center in the region.",
             "The state has experienced rapid urban growth due to increasing commercial activities and population expansion."
            ],

        "bauchi" :["Home to Yankari National Park, Nigeria’s most famous wildlife reserve, featuring elephants, lions, and natural warm springs like Wikki Warm Springs.", 
             "Bauchi State was created in 1976 and is located in northeastern Nigeria. It covers a large land area with both savannah vegetation and rocky landscapes.",
             "The state capital, Bauchi city, serves as an important commercial and educational center in the northeast.",
             "Bauchi State has rich cultural diversity, with several ethnic groups maintaining unique languages, traditions, and festivals."
            ],

        "taraba" :["Called “Nature’s Gift to the Nation,” Taraba has Nigeria’s richest biodiversity. From mountains to forests, it’s one of the most naturally beautiful yet underexplored states.", 
             "Jalingo, the state capital, serves as the administrative and commercial center.",
             "The state is home to many ethnic groups, making it one of Nigeria’s most culturally diverse states.",
             "The Mambilla Plateau in Taraba has one of the coolest climates in Nigeria."
            ],

        "abuja" :["purpose-built capital, chosen for its central location and neutrality. Landmarks like Aso Rock dominate the skyline, and it’s one of the fastest-growing cities in Africa.", 
             "The city was carefully planned by international architects and urban planners, which is why Abuja has wider roads, organized districts, and less congestion compared to many other Nigerian cities.",
             "Aso Rock, a massive natural rock formation standing about 400 meters high, is one of Abuja’s most recognizable landmarks. Important government buildings like the Presidential Villa and the National Assembly are located near it.",
             "Abuja is home to many foreign embassies, international organizations, and government agencies, making it the political and diplomatic center of Nigeria."
            ],

        "plateau" :["Known for its cooler climate due to elevation, Plateau State is often called “The Home of Peace and Tourism.” Jos has historically been a tin-mining hub.", 
             "Jos, the state capital, became famous during the colonial period because of tin mining.",
             "The state contains many rock formations, waterfalls, and scenic hills that attract tourists.",
             ". Agriculture is also important in the state, especially the cultivation of potatoes, vegetables, and fruits."
            ],

        "kwara" :["A cultural bridge between northern and southern Nigeria, Kwara blends Yoruba and Fulani influences. Ilorin, its capital, has a strong Islamic heritage.", 
             "Ilorin, the state capital, is known for blending both northern and Yoruba cultures.",
             "The University of Ilorin, one of Nigeria’s most respected universities, is located in the state.",
             "Kwara has several tourist attractions including Esie Museum, which houses mysterious soapstone figures."
            ],

        "benue" :["Nicknamed the “Food Basket of the Nation,” Benue is a major producer of yams, oranges, and soybeans, thanks to its fertile land.", 
             "Makurdi, the state capital, lies along the Benue River, one of the most important rivers in Nigeria.",
             "Benue is home to major ethnic groups such as the Tiv, Idoma, and Igede, each with distinct cultural traditions.",
             "Agriculture provides employment for a large percentage of the population and plays a major role in the state economy."
            ],

        "nasarawa" :["Rich in solid minerals like baryte and salt, Nasarawa is increasingly important for mining and agriculture.", 
             "Nasarawa State was created in 1996 and is located close to the Federal Capital Territory.",
             "Lafia, the state capital, is known for agriculture and growing commercial activities.",
             "Because of its proximity to Abuja, the state has experienced rapid population growth and urban expansion."
            ],

        "niger" :["The largest state by landmass, Niger is home to major hydroelectric power stations like Kainji Dam, contributing significantly to Nigeria’s electricity supply.", 
             "Minna, the state capital, is an important administrative and agricultural center.",
             "The state plays an important role in hydroelectric power generation in Nigeria.",
             "Farming activities such as rice, yam, and maize cultivation are common throughout the state."
            ],

        "kogi" :["Known as the “Confluence State,” it is where the Niger and Benue rivers meet in Lokoja, a historically important colonial administrative center.", 
             "Kogi has rich mineral resources including coal, limestone, and iron ore.",
             "The state serves as an important transportation link between northern and southern Nigeria.",
             "Kogi State was created in 1991 and is centrally located in Nigeria."
            ],

        "lagos" :["Nigeria’s economic engine and one of Africa’s largest cities. It’s a cultural melting pot, major tech hub, and home to Nollywood and a thriving music industry.", 
             "Before Abuja became the capital, Lagos served as the capital city of Nigeria.",
             "Lagos is known for its vibrant entertainment industry, including music, film, and nightlife.",
             "Despite being the smallest Nigerian state by land area, Lagos is one of the most economically powerful regions in Africa."
            ],

        "oyo" :["Once the heart of the Oyo Empire, this state has deep Yoruba history. Ibadan is one of Africa’s largest cities by land area and a major academic center.", 
             "Oyo State is one of the most historically important states in Yoruba history.",
             "The old Oyo Empire, one of the greatest pre-colonial African empires, originated from this region.",
             "The University of Ibadan, Nigeria’s first university, is located in the state."
            ],

        "ogun" :["Highly industrialized and strategically located near Lagos, Ogun hosts many factories and is also rich in Yoruba heritage sites like Olumo Rock.", 
             " Ogun State is located in southwestern Nigeria and shares a border with the Republic of Benin.",
             "Ogun is one of Nigeria’s leading industrial states because many factories and manufacturing companies operate there.",
             "The state has produced several notable Nigerian leaders, including former President Olusegun Obasanjo."
            ],

        "ondo" :["A leading cocoa-producing state, Ondo plays a major role in Nigeria’s agricultural exports. It also has oil reserves and coastal areas.", 
             "Akure, the state capital, has grown rapidly into an important commercial and administrative city.",
             "The state also has oil-producing areas, especially in the coastal region.",
             "Tourist attractions such as Idanre Hills make Ondo State popular for cultural and natural tourism."
            ],

        "osun" :["Known for the Osun-Osogbo Sacred Grove, a UNESCO World Heritage Site, and vibrant traditional festivals tied to Yoruba spirituality.", 
             "Osogbo, the state capital, is famous for traditional Yoruba art and culture.",
             "Agriculture plays an important role in the economy, especially cocoa and food crop production.",
             "Osun State is known for preserving many traditional Yoruba festivals and customs."
            ],

        "ekiti" :["Famous for its rugged hills and strong emphasis on education, Ekiti has produced many academics and public intellectuals.", 
             "The state is widely respected for its strong educational culture and high number of professors and academics.",
             "Ekiti has many hills, rocky formations, and forests that contribute to its natural beauty.",
             "Farming is common in the state, with cocoa, yam, cassava, and maize being important crops."
            ],

        "enugu" :["Known as the “Coal City,” Enugu played a major role in Nigeria’s colonial economy through coal mining and later became a political center.", 
             "Enugu city became an important administrative center during British colonial rule in eastern Nigeria.",
             "Enugu has several educational institutions and serves as a major urban center in southeastern Nigeria.",
             "Tourism attractions in the state include waterfalls, caves, and historical sites connected to coal mining."
            ],

        "anambra" :["One of Nigeria’s most commercially active states, Anambra is home to wealthy entrepreneurs and dense urban centers like Onitsha.", 
             "Anambra State was created in 1976 and is named after the Omambala River, also known as the Anambra River.",
             "Awka, the state capital, historically became famous for blacksmithing and metalwork long before colonial times.",
             "Anambra State has one of the highest literacy and school enrollment rates in Nigeria, reflecting the strong value placed on education."
            ],

        "imo" :["Known for tourism and entertainment, Owerri is often called the entertainment capital of eastern Nigeria.", 
             "Owerri, the state capital, is known for hospitality, entertainment, and nightlife.",
             "Agriculture remains important, with crops such as cassava, yam, and palm produce widely cultivated.",
             "Imo is known for producing many educated professionals and business leaders in Nigeria."
            ],

        "ebonyi" :["A key agricultural state, especially in rice production, often referred to as the “Salt of the Nation.”", 
             "Salt lakes and mineral deposits can be found in parts of Ebonyi State, contributing to local economic activities.",
             "Ebonyi State was created in 1996 mainly from parts of old Enugu and Abia States.",
             "Ebonyi State has experienced rapid infrastructure development in recent years, including road construction and modern public buildings."
            ],

        "abia" :["Aba, its commercial hub, is famous for manufacturing, especially shoes and garments produced locally.", 
             "Abia State was created on August 27, 1991, from the old Imo State. Its name comes from the initials of four major population groups in the state: Aba, Bende, Isuikwuato, and Afikpo.",
             "Aba, one of the state’s largest cities, is famous for manufacturing and trade. The city is known for producing locally made shoes, bags, clothing, and other goods sold across West Africa.",
             "Ariaria International Market in Aba is one of the busiest markets in Africa. Thousands of traders and craftsmen work there daily, making it a major center for entrepreneurship."
            ],
        
        "rivers" :["A major center of Nigeria’s oil and gas industry, Port Harcourt is known as the “Garden City” and plays a huge role in the country’s economy.", 
             "Port Harcourt, the state capital, is an important industrial and shipping center.",
             "The state has many rivers, creeks, and waterways that support fishing and transportation.",
             "The state is culturally diverse, with several ethnic groups including the Ikwerre, Ijaw, and Ogoni peoples."
            ],

        "akwa ibom" :["Known for cleanliness, hospitality, and infrastructure, Uyo is one of Nigeria’s most well-planned cities.", 
             "Akwa Ibom State was created in 1987 from Cross River State and is located in the coastal southern region of Nigeria.",
             "Akwa Ibom is one of Nigeria’s largest oil-producing states, contributing significantly to the country’s economy through petroleum exports.",
             "Ibom Air, a state-owned airline established in 2019, has become one of the most respected local airlines in Nigeria due to its reputation for punctuality and service quality."
            ],

        "cross river" :["A tourism hotspot, famous for the Calabar Carnival, often called “Africa’s biggest street party.”", 
             "Calabar, the capital city, was once one of Nigeria’s most important colonial ports during British rule.",
             "Cross River State is located in southern Nigeria and shares an international border with Cameroon.",
             "Obudu Mountain Resort, located in the state, is one of Nigeria’s best-known tourist destinations because of its cool climate and mountain scenery."
            ],

        "delta" :["Rich in oil resources, Delta is also culturally diverse, with multiple ethnic groups and vibrant traditions.", 
             "Delta State was created in 1991 from the former Bendel State and is located in the oil-rich Niger Delta region.",
             "The state capital, Asaba, lies along the Niger River and has grown into an important commercial city.",
             "Warri, one of the largest cities in the state, is known for shipping, oil activities, and diverse cultural communities."
            ],

        "bayelsa" :["Located in the heart of the Niger Delta, Bayelsa is largely riverine, with communities connected by waterways.", 
             "Yenagoa, the capital city, developed rapidly after the state was created and now serves as the political and administrative center.",
             "Much of Bayelsa is covered by rivers, creeks, and mangrove forests, making water transportation very important in many communities.",
             "The state is rich in crude oil and natural gas, which are major contributors to Nigeria’s export earnings."
            ],

        "edo" :["Home to the ancient Benin Kingdom, Edo is globally renowned for its historic bronze sculptures and advanced pre-colonial civilization.", 
             "Edo State is historically famous for the Benin Kingdom, one of the greatest ancient kingdoms in West Africa.",
             "Benin City, the state capital, is known worldwide for its bronze artworks and traditional craftsmanship.",
             "The Benin Moats, built centuries ago for defense, are considered among the largest earthworks ever constructed by humans."
            ]

    }

    let stateFactArray = facts[state]  || ["Not a State"]
    let randomIndex = Math.floor(Math.random() * stateFactArray.length)

    document.getElementById("screen").value = stateFactArray[randomIndex]
    document.getElementById("state").value = ""
}
const availableStates = Object.keys(regions)
let statesList = document.getElementById("statesList")

availableStates.forEach(function(state){
    statesList.innerHTML += "<span onclick='document.getElementById(\"state\").value = \"" + state + "\"; calc()'>" + state + "</span>" 
})