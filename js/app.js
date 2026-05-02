const allQuestions = [
    // --- SET 1: MASHUP (Questions 1-30) ---
    {
        question: "Which iconic Swedish band won Eurovision in 1974 and has sold over 380 million albums worldwide?",
        options: ["Roxette", "ABBA", "The Cardigans", "Ace of Base"],
        answer: "ABBA",
        explanation: "Correct! ABBA's victory with 'Waterloo' started a global phenomenon. They even have a dedicated museum in Stockholm.",
        category: "music"
    },
    {
        question: "Prague-born writer Franz Kafka is famous for 'The Metamorphosis'. What unusual thing happens to the protagonist?",
        options: ["He turns into an insect", "He becomes invisible", "He travels through time", "He wakes up as a king"],
        answer: "He turns into an insect",
        explanation: "Spot on! The term 'Kafkaesque' is now used globally for surreal and nightmarish bureaucratic situations.",
        category: "literature"
    },
    {
        question: "Which surrealist Spanish artist famously painted 'The Persistence of Memory', featuring melting watches?",
        options: ["Pablo Picasso", "Joan Miró", "Salvador Dalí", "Francisco Goya"],
        answer: "Salvador Dalí",
        explanation: "Correct! Dalí claimed the idea for the melting clocks came from watching Camembert cheese melt in the sun.",
        category: "art_architecture"
    },
    {
        question: "Nikola Tesla, the pioneer of alternating current, was born in a village in which modern-day Balkan country?",
        options: ["Serbia", "Romania", "Croatia", "Bulgaria"],
        answer: "Croatia",
        explanation: "Correct! Born in Smiljan, Croatia, Tesla's inventions paved the way for modern electrical engineering.",
        category: "science_innovation"
    },
    {
        question: "In Norse mythology, who is the hammer-wielding god associated with thunder and lightning?",
        options: ["Odin", "Loki", "Thor", "Freyr"],
        answer: "Thor",
        explanation: "Indeed! Thor's hammer, Mjölnir, was said to be capable of leveling mountains.",
        category: "mythology_folklore"
    },
    {
        question: "Which Danish concept describes a quality of coziness and comfortable conviviality?",
        options: ["Fika", "Hygge", "Siesta", "Lagom"],
        answer: "Hygge",
        explanation: "Correct! Hygge is about creating a warm atmosphere and enjoying the good things in life with friends.",
        category: "lifestyle_pop"
    },
    {
        question: "Which French leader rose to prominence during the Revolution and eventually became Emperor?",
        options: ["Louis XIV", "Charles de Gaulle", "Napoleon Bonaparte", "Charlemagne"],
        answer: "Napoleon Bonaparte",
        explanation: "Indeed! Napoleon's legal reform, the Napoleonic Code, still influences many civil law systems today.",
        category: "history_figures"
    },
    {
        question: "Which country is known as the 'Land of Fire and Ice' due to its glaciers and volcanoes?",
        options: ["Norway", "Iceland", "Finland", "Denmark"],
        answer: "Iceland",
        explanation: "Correct! Iceland sits on the Mid-Atlantic Ridge and has roughly 30 active volcanic systems.",
        category: "nature_geography"
    },
    {
        question: "The 'Enescu Festival', one of the most prestigious classical music events, takes place in which city?",
        options: ["Budapest", "Bucharest", "Prague", "Warsaw"],
        answer: "Bucharest",
        explanation: "Correct! Named after George Enescu, it is the largest classical music festival and competition in Romania.",
        category: "music"
    },
    {
        question: "Which Spanish author wrote 'Don Quixote', often cited as the first modern novel?",
        options: ["Federico García Lorca", "Miguel de Cervantes", "Gabriel García Márquez", "Lope de Vega"],
        answer: "Miguel de Cervantes",
        explanation: "Exactly! It is one of the most translated books in history, second only to the Bible.",
        category: "literature"
    },
    {
        question: "The 'Guggenheim Museum', famous for its titanium-clad curves, is located in which Spanish city?",
        options: ["Madrid", "Barcelona", "Bilbao", "Seville"],
        answer: "Bilbao",
        explanation: "Correct! Designed by Frank Gehry, it transformed the city's economy through the 'Bilbao Effect'.",
        category: "art_architecture"
    },
    {
        question: "Marie Curie, the first person to win two Nobel Prizes in different fields, was born in which country?",
        options: ["France", "Poland", "Germany", "Belgium"],
        answer: "Poland",
        explanation: "Indeed! Born in Warsaw, she moved to Paris for her studies and discovered radium and polonium.",
        category: "science_innovation"
    },
    {
        question: "The legend of 'Dracula' was inspired by Vlad the Impaler, a ruler of which historical region?",
        options: ["Bavaria", "Transylvania", "Andalusia", "Dalmatia"],
        answer: "Transylvania",
        explanation: "Exactly! Bram Stoker used the history of Vlad Țepeș to create the most famous vampire in literature.",
        category: "mythology_folklore"
    },
    {
        question: "The 'Siesta' is a famous short nap taken in the afternoon, primarily associated with which country?",
        options: ["Italy", "Portugal", "Greece", "Spain"],
        answer: "Spain",
        explanation: "Correct! It was traditionally a way to avoid the peak heat of the Mediterranean sun.",
        category: "lifestyle_pop"
    },
    {
        question: "The Danube, Europe's second-longest river, flows through or touches how many countries?",
        options: ["5", "7", "10", "12"],
        answer: "10",
        explanation: "Impressive! It passes through Germany, Austria, Slovakia, Hungary, Croatia, Serbia, Romania, Bulgaria, Moldova, and Ukraine.",
        category: "nature_geography"
    },
    {
        question: "Which German composer wrote the 'Ode to Joy', which is now the anthem of the European Union?",
        options: ["Bach", "Wagner", "Beethoven", "Brahms"],
        answer: "Beethoven",
        explanation: "Correct! Beethoven was completely deaf when he finished his 9th Symphony, which contains this anthem.",
        category: "music"
    },
    {
        question: "The word 'robot' was first used in a play by which Czech author?",
        options: ["Milan Kundera", "Karel Čapek", "Václav Havel", "Jaroslav Hašek"],
        answer: "Karel Čapek",
        explanation: "Correct! The term comes from the Czech word 'robota', meaning forced labor.",
        category: "literature"
    },
    {
        question: "Which Romanian-born sculptor is considered a pioneer of modernism, famous for 'The Endless Column'?",
        options: ["Constantin Brâncuși", "Auguste Rodin", "Alberto Giacometti", "Henry Moore"],
        answer: "Constantin Brâncuși",
        explanation: "Exactly! Brâncuși is often called the 'patriarch of modern sculpture'.",
        category: "art_architecture"
    },
    {
        question: "The World Wide Web (WWW) was invented in 1989 at which European laboratory?",
        options: ["CERN", "ESA", "Oxford", "Max Planck Institute"],
        answer: "CERN",
        explanation: "Correct! Tim Berners-Lee invented it to help scientists share information more easily.",
        category: "science_innovation"
    },
    {
        question: "In Greek mythology, which goddess was born from the sea foam near the island of Cyprus?",
        options: ["Hera", "Athena", "Aphrodite", "Artemis"],
        answer: "Aphrodite",
        explanation: "Correct! She is the goddess of love and beauty, known as Venus in Roman mythology.",
        category: "mythology_folklore"
    },
    {
        question: "The concept of 'Fika'—a social coffee break with pastries—is a cornerstone of which culture?",
        options: ["Finnish", "Swedish", "Norwegian", "Danish"],
        answer: "Swedish",
        explanation: "Exactly! It's a daily ritual where people slow down to connect over coffee and 'bullar' (buns).",
        category: "lifestyle_pop"
    },
    {
        question: "Which document, signed in 1215 in England, limited the king's power and founded modern law?",
        options: ["The Magna Carta", "The Treaty of Versailles", "The Napoleonic Code", "The Declaration of Rights"],
        answer: "The Magna Carta",
        explanation: "Correct! It established that the king is not above the law.",
        category: "history_figures"
    },
    {
        question: "Which mountain, on the border of France and Italy, is the highest peak in the Alps?",
        options: ["Mount Etna", "Mont Blanc", "The Matterhorn", "Mount Olympus"],
        answer: "Mont Blanc",
        explanation: "Correct! It stands at 4,807 meters and is a symbol of European mountaineering.",
        category: "nature_geography"
    },
    {
        question: "Which world-famous electronic music festival takes place annually in Boom, Belgium?",
        options: ["Glastonbury", "Tomorrowland", "Sziget", "Exit"],
        answer: "Tomorrowland",
        explanation: "Correct! It is known for its incredible stage designs and international lineup.",
        category: "music"
    },
    {
        question: "Which Danish author wrote 'The Little Mermaid' and 'The Ugly Duckling'?",
        options: ["Hans Christian Andersen", "Søren Kierkegaard", "Henrik Ibsen", "Knut Hamsun"],
        answer: "Hans Christian Andersen",
        explanation: "Indeed! His stories have been translated into more than 125 languages.",
        category: "literature"
    },
    {
        question: "The 'Acropolis' is an ancient citadel located on a rocky outcrop above which capital?",
        options: ["Rome", "Athens", "Madrid", "Lisbon"],
        answer: "Athens",
        explanation: "Correct! It contains the Parthenon, one of the most famous buildings in the world.",
        category: "art_architecture"
    },
    {
        question: "Who proposed the heliocentric system, stating that the Earth revolves around the Sun?",
        options: ["Galileo", "Copernicus", "Kepler", "Newton"],
        answer: "Copernicus",
        explanation: "Correct! Nicolaus Copernicus was a Polish astronomer whose work changed our view of the universe.",
        category: "science_innovation"
    },
    {
        question: "Which mythical creature, a half-man and half-bull, lived in a Labyrinth in Crete?",
        options: ["Centaur", "Minotaur", "Cyclops", "Griffin"],
        answer: "Minotaur",
        explanation: "Correct! He was eventually defeated by the hero Theseus.",
        category: "mythology_folklore"
    },
    {
        question: "Which city is famous for its 'Oktoberfest', the world's largest Volksfest (beer festival)?",
        options: ["Berlin", "Vienna", "Munich", "Zurich"],
        answer: "Munich",
        explanation: "Correct! It has been held annually since 1810 to celebrate a royal wedding.",
        category: "lifestyle_pop"
    },
    {
        question: "Which Portuguese explorer was the first European to reach India by sea?",
        options: ["Christopher Columbus", "Vasco da Gama", "Ferdinand Magellan", "Bartolomeu Dias"],
        answer: "Vasco da Gama",
        explanation: "Correct! His discovery of the sea route to India opened an age of global imperialism.",
        category: "history_figures"
    },

    // --- CONTINUAREA PANA LA 120 (Categorii amestecate) ---
    {
        question: "Which musical genre, known for its soulful and sad melodies, is a national symbol of Portugal?",
        options: ["Flamenco", "Fado", "Opera", "Tango"],
        answer: "Fado",
        explanation: "Correct! Fado is characterized by mournful tunes and lyrics, often about the sea or the life of the poor.",
        category: "music"
    },
    {
        question: "Who wrote 'The Divine Comedy', a fundamental work of Italian and world literature?",
        options: ["Petrarch", "Boccaccio", "Dante Alighieri", "Machiavelli"],
        answer: "Dante Alighieri",
        explanation: "Indeed! Dante is often referred to as the 'Father of the Italian language'.",
        category: "literature"
    },
    {
        question: "The 'Sagrada Família' is a massive, unfinished basilica designed by which architect?",
        options: ["Le Corbusier", "Frank Lloyd Wright", "Antoni Gaudí", "Ludwig Mies van der Rohe"],
        answer: "Antoni Gaudí",
        explanation: "Correct! It has been under construction in Barcelona since 1882.",
        category: "art_architecture"
    },
    {
        question: "Which British scientist is credited with discovering penicillin, saving millions of lives?",
        options: ["Alexander Fleming", "Isaac Newton", "Charles Darwin", "Stephen Hawking"],
        answer: "Alexander Fleming",
        explanation: "Correct! He discovered it by accident when he found mold growing in a petri dish in 1928.",
        category: "science_innovation"
    },
    {
        question: "In Baltic folklore, 'Laima' is the goddess of which human aspect?",
        options: ["War", "Luck and Fate", "Sea", "Thunder"],
        answer: "Luck and Fate",
        explanation: "Correct! Laima is a major deity in Latvian and Lithuanian mythology.",
        category: "mythology_folklore"
    },
    {
        question: "The 'Eurovision Song Contest' began in 1956. Which country has won it the most times?",
        options: ["Sweden", "Ireland", "France", "United Kingdom"],
        answer: "Ireland",
        explanation: "Actually, it's a tie! Both Ireland and Sweden have 7 wins each as of 2024.",
        category: "lifestyle_pop"
    },
    {
        question: "Which wall was built in 1961 and fell in 1989, symbolizing the end of the Cold War?",
        options: ["The Great Wall", "The Berlin Wall", "The Roman Wall", "The Iron Curtain"],
        answer: "The Berlin Wall",
        explanation: "Correct! Its fall led to the reunification of Germany and the collapse of the Soviet bloc.",
        category: "history_figures"
    },
    {
        question: "The 'Verdon Gorge', often called the 'Grand Canyon of Europe', is located in which country?",
        options: ["Spain", "France", "Switzerland", "Italy"],
        answer: "France",
        explanation: "Correct! It is famous for its turquoise-green water and dramatic limestone cliffs.",
        category: "nature_geography"
    },
    // --- ART & ARCHITECTURE ---
    {
        question: "The 'Louvre Museum', the world's largest art museum, is located in which city?",
        options: ["London", "Paris", "Rome", "Madrid"],
        answer: "Paris",
        explanation: "Correct! It houses thousands of works, including the Mona Lisa and the Venus de Milo.",
        category: "art_architecture"
    },
    {
        question: "Which architectural style, famous for pointed arches and flying buttresses, originated in France in the 12th century?",
        options: ["Romanesque", "Baroque", "Gothic", "Renaissance"],
        answer: "Gothic",
        explanation: "Correct! Notre-Dame de Paris is one of the most famous examples of Gothic architecture.",
        category: "art_architecture"
    },
    // --- LIFESTYLE & POP ---
    {
        question: "The 'Michelin Star' rating system for restaurants originated in which country?",
        options: ["Germany", "Italy", "France", "Belgium"],
        answer: "France",
        explanation: "Indeed! It was originally a guide created by the Michelin tire company to help motorists find good places to eat.",
        category: "lifestyle_pop"
    },
    {
        question: "Which Mediterranean country is the world's leading producer of olive oil?",
        options: ["Greece", "Italy", "Spain", "Turkey"],
        answer: "Spain",
        explanation: "Correct! Spain produces nearly half of the world's total supply of olive oil.",
        category: "lifestyle_pop"
    },
    // --- NATURE & GEOGRAPHY ---
    {
        question: "The 'Fiords'—long, narrow inlets with steep cliffs—are a famous natural feature of which country?",
        options: ["Sweden", "Norway", "Denmark", "Finland"],
        answer: "Norway",
        explanation: "Spot on! Norway has over 1,000 fjords, created by retreating glaciers during the ice ages.",
        category: "nature_geography"
    },
    {
        question: "Which sea, located between Southern Europe and Northern Africa, was known by the Romans as 'Mare Nostrum'?",
        options: ["The Baltic Sea", "The Mediterranean Sea", "The Black Sea", "The North Sea"],
        answer: "The Mediterranean Sea",
        explanation: "Correct! 'Mare Nostrum' means 'Our Sea' in Latin.",
        category: "nature_geography"
    },
    // --- MUSIC ---
    {
        question: "The famous operatic tenor Luciano Pavarotti was born in which country?",
        options: ["Spain", "France", "Italy", "Greece"],
        answer: "Italy",
        explanation: "Correct! Pavarotti was one of the most commercially successful tenors of all time.",
        category: "music"
    },
    {
        question: "Which city is considered the 'Music Capital of the World' due to its rich classical music heritage (Mozart, Strauss, etc.)?",
        options: ["Salzburg", "Vienna", "Berlin", "Prague"],
        answer: "Vienna",
        explanation: "Exactly! Vienna has been a major center for musical innovation for centuries.",
        category: "music"
    },
    // --- HISTORY & FIGURES ---
    {
        question: "Who was the 'Iron Lady', the first female Prime Minister of the United Kingdom?",
        options: ["Queen Elizabeth II", "Margaret Thatcher", "Angela Merkel", "Theresa May"],
        answer: "Margaret Thatcher",
        explanation: "Correct! She served as Prime Minister from 1979 to 1990.",
        category: "history_figures"
    },
    {
        question: "The 'Renaissance', a period of great cultural rebirth, began in which European region?",
        options: ["Tuscany, Italy", "Bavaria, Germany", "Andalusia, Spain", "Île-de-France"],
        answer: "Tuscany, Italy",
        explanation: "Indeed! Florence is often called the 'Cradle of the Renaissance'.",
        category: "history_figures"
    },
    // --- SCIENCE & INNOVATION ---
    {
        question: "Which English scientist is famous for his work on gravity and supposedly got his inspiration from a falling apple?",
        options: ["Isaac Newton", "Charles Darwin", "Stephen Hawking", "Alan Turing"],
        answer: "Isaac Newton",
        explanation: "Correct! His work 'Principia Mathematica' laid the foundations for classical mechanics.",
        category: "science_innovation"
    },
    {
        question: "The 'Periodic Table of Elements' was created by which Russian chemist while he was trying to organize the known elements?",
        options: ["Dmitri Mendeleev", "Ivan Pavlov", "Mikhail Lomonosov", "Yuri Gagarin"],
        answer: "Dmitri Mendeleev",
        explanation: "Indeed! Legend says he saw the complete table in a dream after working on it for days.",
        category: "science_innovation"
    },
    // --- MUSIC ---
    {
        question: "Which Italian composer is world-famous for 'The Four Seasons', a set of four violin concertos?",
        options: ["Antonio Vivaldi", "Giacomo Puccini", "Giuseppe Verdi", "Gioachino Rossini"],
        answer: "Antonio Vivaldi",
        explanation: "Correct! Vivaldi was also a priest and was known as 'The Red Priest' because of his red hair.",
        category: "music"
    },
    {
        question: "The electronic music duo 'Daft Punk', famous for wearing robot helmets, originated in which country?",
        options: ["Germany", "Sweden", "France", "Netherlands"],
        answer: "France",
        explanation: "Correct! They were pioneers of the French house movement and rarely showed their faces in public.",
        category: "music"
    },
    // --- LITERATURE ---
    {
        question: "Which play by William Shakespeare features the famous line 'To be, or not to be: that is the question'?",
        options: ["Macbeth", "Romeo and Juliet", "Hamlet", "Othello"],
        answer: "Hamlet",
        explanation: "Correct! Hamlet is Shakespeare's longest play and is considered among the most powerful tragedies in English literature.",
        category: "literature"
    },
    {
        question: "The 'Little Prince' (Le Petit Prince), one of the most translated books in the world, was written by which French aviator?",
        options: ["Antoine de Saint-Exupéry", "Victor Hugo", "Gustave Flaubert", "Marcel Proust"],
        answer: "Antoine de Saint-Exupéry",
        explanation: "Spot on! The book is a poetic tale about a young prince who visits various planets in space.",
        category: "literature"
    },
    // --- MYTHOLOGY & FOLKLORE ---
    {
        question: "In Irish folklore, what is the name of the supernatural creature that resembles a tiny old man and hides a pot of gold?",
        options: ["Banshee", "Leprechaun", "Selkie", "Kelpie"],
        answer: "Leprechaun",
        explanation: "Correct! According to legend, if you catch one, he must grant you three wishes in exchange for his freedom.",
        category: "mythology_folklore"
    },
    {
        question: "Which Greek hero was famous for his twelve labors, which included slaying the Nemean Lion?",
        options: ["Achilles", "Hercules", "Perseus", "Jason"],
        answer: "Hercules",
        explanation: "Correct! He is the son of Zeus and is known for his incredible strength and adventures.",
        category: "mythology_folklore"
    },
    // --- LIFESTYLE & POP ---
    {
        question: "Which country is the birthplace of the 'LEGO' group, whose name comes from the phrase 'Leg Godt' (Play Well)?",
        options: ["Sweden", "Norway", "Denmark", "Germany"],
        answer: "Denmark",
        explanation: "Indeed! In 2015, Brand Finance named Lego the world's 'most powerful brand'.",
        category: "lifestyle_pop"
    },
    {
        question: "The 'Cannes Film Festival', one of the most prestigious in the world, is held annually on the Riviera of which country?",
        options: ["Italy", "Spain", "France", "Monaco"],
        answer: "France",
        explanation: "Correct! It was founded in 1946 and previews new films of all genres from around the world.",
        category: "lifestyle_pop"
    },
    // --- NATURE & GEOGRAPHY ---
    {
        question: "The 'Black Forest' (Schwarzwald), famous for its cuckoo clocks and scenic mountains, is located in which country?",
        options: ["Austria", "Switzerland", "Germany", "Poland"],
        answer: "Germany",
        explanation: "Correct! It's a large forested mountain range in the state of Baden-Württemberg.",
        category: "nature_geography"
    },
    {
        question: "Which European country is home to the most lakes in the world per square kilometer, often called the 'Land of a Thousand Lakes'?",
        options: ["Sweden", "Finland", "Norway", "Estonia"],
        answer: "Finland",
        explanation: "Correct! Finland actually has about 188,000 lakes.",
        category: "nature_geography"
    },
    // --- HISTORY & FIGURES ---
    {
        question: "Who was the 'Maid of Orleans', a national heroine of France who led the French army to victory at Orléans at age 18?",
        options: ["Marie Antoinette", "Joan of Arc", "Catherine de' Medici", "Eleanor of Aquitaine"],
        answer: "Joan of Arc",
        explanation: "Correct! She was later canonized as a Roman Catholic saint.",
        category: "history_figures"
    },
    {
        question: "The 'Vatican City', the smallest independent state in the world, is an enclave located within which city?",
        options: ["Florence", "Milan", "Rome", "Venice"],
        answer: "Rome",
        explanation: "Indeed! It became independent from Italy in 1929 through the Lateran Treaty.",
        category: "history_figures"
    },
    // --- ART & ARCHITECTURE ---
    {
        question: "Which Dutch post-impressionist painter created 'The Starry Night' while staying at an asylum in Saint-Rémy-de-Provence?",
        options: ["Rembrandt", "Vincent van Gogh", "Johannes Vermeer", "Piet Mondrian"],
        answer: "Vincent van Gogh",
        explanation: "Correct! He only sold one painting during his lifetime but is now one of the most famous artists ever.",
        category: "art_architecture"
    },
    {
        question: "The 'Colosseum', the largest ancient amphitheatre ever built, is located in the heart of which city?",
        options: ["Athens", "Rome", "Istanbul", "Naples"],
        answer: "Rome",
        explanation: "Exactly! It could hold between 50,000 and 80,000 spectators for gladiatorial contests.",
        category: "art_architecture"
    },
    // --- LIFESTYLE & POP ---
    {
        question: "Which country is famous for its 'Waffle' varieties, including the Brussels and Liège waffles?",
        options: ["Netherlands", "Belgium", "France", "Germany"],
        answer: "Belgium",
        explanation: "Correct! Belgian waffles are known for having larger squares and deeper pockets than American ones.",
        category: "lifestyle_pop"
    },
    {
        question: "The 'Giro d'Italia' is a prestigious long-distance road bicycle race held annually in which country?",
        options: ["Spain", "France", "Italy", "Switzerland"],
        answer: "Italy",
        explanation: "Correct! Along with the Tour de France and Vuelta a España, it makes up cycling's prestigious Grand Tours.",
        category: "lifestyle_pop"
    },
    // --- NATURE & GEOGRAPHY ---
    {
        question: "The 'Alps' mountain range stretches across how many European countries?",
        options: ["4", "6", "8", "10"],
        answer: "8",
        explanation: "Indeed! They cover France, Switzerland, Monaco, Italy, Liechtenstein, Austria, Germany, and Slovenia.",
        category: "nature_geography"
    },
    {
        question: "Which island in the Mediterranean is the largest by area and is home to the active volcano Mount Etna?",
        options: ["Sardinia", "Cyprus", "Sicily", "Crete"],
        answer: "Sicily",
        explanation: "Correct! Sicily is an autonomous region of Italy with a rich and unique history.",
        category: "nature_geography"
    },
    // --- HISTORY & FIGURES ---
    {
        question: "Which Polish labor leader co-founded 'Solidarity' (Solidarność), the first independent trade union in the Soviet bloc?",
        options: ["Lech Wałęsa", "Karol Wojtyła", "Andrzej Duda", "Tadeusz Mazowiecki"],
        answer: "Lech Wałęsa",
        explanation: "Correct! He won the Nobel Peace Prize in 1983 and later became the first democratically elected President of Poland.",
        category: "history_figures"
    },
    {
        question: "Robert Schuman, one of the 'Founding Fathers' of the European Union, was a statesman from which country?",
        options: ["Germany", "Belgium", "France", "Luxembourg"],
        answer: "France",
        explanation: "Indeed! The Schuman Declaration, presented on May 9th, 1950, proposed the creation of a European Coal and Steel Community.",
        category: "history_figures"
    },
    // --- MUSIC ---
    {
        question: "Jean Sibelius, whose music is said to have helped his country gain independence from Russia, is the national composer of...?",
        options: ["Estonia", "Finland", "Sweden", "Latvia"],
        answer: "Finland",
        explanation: "Correct! His masterpiece 'Finlandia' is a powerful symbol of Finnish nationalism.",
        category: "music"
    },
    {
        question: "Which Icelandic artist is famous for her eclectic musical style and her 'Swan Dress' at the 2001 Oscars?",
        options: ["Sigur Rós", "Björk", "Emilíana Torrini", "Of Monsters and Men"],
        answer: "Björk",
        explanation: "Exactly! Björk is a global icon of avant-garde pop and has won numerous international awards.",
        category: "music"
    },
    // --- NATURE & GEOGRAPHY ---
    {
        question: "The 'Plitvice Lakes National Park', famous for its 16 terraced lakes joined by waterfalls, is located in...?",
        options: ["Slovenia", "Croatia", "Montenegro", "Albania"],
        answer: "Croatia",
        explanation: "Correct! It is a UNESCO World Heritage site and one of the oldest and largest national parks in Croatia.",
        category: "nature_geography"
    },
    {
        question: "Which Alpine lake in Slovenia is famous for its small island with a church and a medieval castle perched on a cliff?",
        options: ["Lake Garda", "Lake Bled", "Lake Como", "Lake Constance"],
        answer: "Lake Bled",
        explanation: "Indeed! Lake Bled is one of the most photographed spots in Europe due to its fairy-tale appearance.",
        category: "nature_geography"
    },
    // --- ART & ARCHITECTURE ---
    {
        question: "The 'Kiss' (Der Kuss) is the most famous oil painting by which Austrian Symbolist painter?",
        options: ["Egon Schiele", "Gustav Klimt", "Oskar Kokoschka", "Friedensreich Hundertwasser"],
        answer: "Gustav Klimt",
        explanation: "Correct! The painting belongs to his 'Golden Period', where he used gold leaf in many of his works.",
        category: "art_architecture"
    },
    {
        question: "Which Norwegian artist created 'The Scream', an iconic image that represents the universal anxiety of modern man?",
        options: ["Edvard Munch", "Odd Nerdrum", "Johan Christian Dahl", "Adolph Tidemand"],
        answer: "Edvard Munch",
        explanation: "Correct! There are actually four versions of 'The Scream' created by Munch in different media.",
        category: "art_architecture"
    },
    // --- SCIENCE & INNOVATION ---
    {
        question: "Who is credited with inventing the 'Printing Press' in the 15th century, starting the Information Revolution?",
        options: ["Leonardo da Vinci", "Johannes Gutenberg", "Galileo Galilei", "Nicolaus Copernicus"],
        answer: "Johannes Gutenberg",
        explanation: "Correct! His invention made books affordable and played a key role in the development of the Renaissance and the Reformation.",
        category: "science_innovation"
    },
    {
        question: "Louis Pasteur, a French biologist and chemist, is famous for inventing which process to make milk safe to drink?",
        options: ["Fermentation", "Pasteurization", "Distillation", "Sterilization"],
        answer: "Pasteurization",
        explanation: "Indeed! Pasteurization uses heat to kill bacteria in food and beverages without ruining the flavor.",
        category: "science_innovation"
    },
    // --- MYTHOLOGY & FOLKLORE ---
    {
        question: "According to Jewish folklore, which giant clay creature was created by a Rabbi in Prague to protect the city's ghetto?",
        options: ["The Golem", "The Krampus", "The Banshee", "The Troll"],
        answer: "The Golem",
        explanation: "Exactly! The legend of the Golem of Prague remains one of the most famous supernatural tales in Central Europe.",
        category: "mythology_folklore"
    },
    {
        question: "The 'Lorelei' is a legendary water spirit or mermaid associated with a steep rock on the bank of which river?",
        options: ["The Danube", "The Rhine", "The Seine", "The Thames"],
        answer: "The Rhine",
        explanation: "Correct! German legends say her beautiful singing would distract sailors, causing them to crash their ships.",
        category: "mythology_folklore"
    },
    // --- LIFESTYLE & POP ---
    {
        question: "In which country is the 'Sauna' culture so vital that there is roughly one sauna for every two people?",
        options: ["Sweden", "Estonia", "Finland", "Lithuania"],
        answer: "Finland",
        explanation: "Correct! In Finland, saunas are a place to relax with family and friends and even conduct business meetings.",
        category: "lifestyle_pop"
    },
    {
        question: "Which country is the world leader in bicycle usage, with more bikes than people in cities like Amsterdam?",
        options: ["Denmark", "Germany", "The Netherlands", "Belgium"],
        answer: "The Netherlands",
        explanation: "Exactly! The flat terrain and excellent infrastructure make cycling the primary mode of transport for many Dutch people.",
        category: "lifestyle_pop"
    },
    // --- LITERATURE ---
    {
        question: "Which Irish author wrote the complex modernist novel 'Ulysses', which takes place entirely in one day in Dublin?",
        options: ["Oscar Wilde", "James Joyce", "Samuel Beckett", "W.B. Yeats"],
        answer: "James Joyce",
        explanation: "Correct! 'Ulysses' is considered one of the most important works of modernist literature.",
        category: "literature"
    },
    {
        question: "The 'Divine Comedy' (Inferno, Purgatorio, Paradiso) was written by which father of the Italian language?",
        options: ["Petrarch", "Boccaccio", "Dante Alighieri", "Machiavelli"],
        answer: "Dante Alighieri",
        explanation: "Indeed! Dante chose to write in the Tuscan dialect instead of Latin, making literature accessible to everyone.",
        category: "literature"
    },
    // --- HISTORY & FIGURES ---
    {
        question: "Which country experienced the 'Velvet Revolution' in 1989, a non-violent transition of power from communism?",
        options: ["Poland", "Hungary", "Czechoslovakia", "Romania"],
        answer: "Czechoslovakia",
        explanation: "Correct! It led to the downfall of the communist regime and the election of Václav Havel as president.",
        category: "history_figures"
    },
    {
        question: "Who was the 'Sun King' of France, who built the Palace of Versailles and reigned for 72 years?",
        options: ["Louis XIV", "Louis XVI", "Napoleon III", "Francis I"],
        answer: "Louis XIV",
        explanation: "Correct! His reign is the longest recorded of any monarch of a sovereign country in European history.",
        category: "history_figures"
    },
    // --- NATURE & GEOGRAPHY ---
    {
        question: "The 'Giant's Causeway', consisting of about 40,000 interlocking basalt columns, is located in which country?",
        options: ["Scotland", "Northern Ireland", "Iceland", "Wales"],
        answer: "Northern Ireland",
        explanation: "Correct! While science says it was formed by volcanic activity, legend says it was built by a giant named Finn MacCool.",
        category: "nature_geography"
    },
    {
        question: "Which active volcano in Italy destroyed the ancient cities of Pompeii and Herculaneum in 79 AD?",
        options: ["Mount Etna", "Mount Vesuvius", "Stromboli", "Vulcano"],
        answer: "Mount Vesuvius",
        explanation: "Correct! It is still considered one of the most dangerous volcanoes in the world because of the population living nearby.",
        category: "nature_geography"
    },
    // --- ART & ARCHITECTURE ---
    {
        question: "The 'Rijksmuseum', which houses masterpieces by Rembrandt and Vermeer, is located in which city?",
        options: ["Brussels", "Amsterdam", "Antwerp", "Rotterdam"],
        answer: "Amsterdam",
        explanation: "Exactly! Its most famous display is Rembrandt's massive painting, 'The Night Watch'.",
        category: "art_architecture"
    },
    {
        question: "Which British scientist, though her work was often overlooked at the time, was key to discovering the structure of DNA?",
        options: ["Marie Curie", "Rosalind Franklin", "Ada Lovelace", "Jane Goodall"],
        answer: "Rosalind Franklin",
        explanation: "Correct! Her X-ray diffraction images of DNA were vital to the work of Watson and Crick.",
        category: "science_innovation"
    },
    // --- SCIENCE & INNOVATION ---
    {
        question: "Which communication software, allowing for video calls over the internet, was founded by developers from Estonia?",
        options: ["WhatsApp", "Skype", "Zoom", "Telegram"],
        answer: "Skype",
        explanation: "Correct! Skype was created in 2003 by Niklas Zennström and Janus Friis, along with Estonian developers. It revolutionized global communication.",
        category: "science_innovation"
    },
    {
        question: "Alfred Nobel, the inventor of dynamite, left his fortune to establish the Nobel Prizes. Which country was he from?",
        options: ["Norway", "Sweden", "Denmark", "Switzerland"],
        answer: "Sweden",
        explanation: "Indeed! While the Peace Prize is awarded in Oslo, Norway, the other Nobel Prizes are presented in Stockholm, Sweden.",
        category: "science_innovation"
    },
    // --- LIFESTYLE & POP ---
    {
        question: "Which prestigious tennis tournament, held in London, is the oldest in the world and requires players to wear almost entirely white?",
        options: ["Roland Garros", "Wimbledon", "US Open", "Australian Open"],
        answer: "Wimbledon",
        explanation: "Correct! Wimbledon is the only Grand Slam tournament still played on grass, the game's original surface.",
        category: "lifestyle_pop"
    },
    {
        question: "The 'Tour de France', the world's most famous bicycle race, always concludes with a final stage in which iconic location?",
        options: ["The Eiffel Tower", "Champs-Élysées", "Mont-Saint-Michel", "The Louvre"],
        answer: "Champs-Élysées",
        explanation: "Exactly! Since 1975, the final sprint of the Tour has taken place on this famous Parisian avenue.",
        category: "lifestyle_pop"
    },
    // --- HISTORY & FIGURES ---
    {
        question: "Which medieval ruler, known as 'Stephen the Great', led Moldavia for 47 years and was a key defender of European borders?",
        options: ["Mircea the Elder", "Vlad the Impaler", "Stephen the Great", "Michael the Brave"],
        answer: "Stephen the Great",
        explanation: "Correct! He is a national hero in both Romania and the Republic of Moldova, known for winning almost all his battles against the Ottomans.",
        category: "history_figures"
    },
    {
        question: "Who was the 'Iron Chancellor' who unified Germany in 1871 and established the first modern welfare state?",
        options: ["Otto von Bismarck", "Friedrich Nietzsche", "Ludwig II", "Wilhelm II"],
        answer: "Otto von Bismarck",
        explanation: "Correct! Bismarck was a master of 'Realpolitik' and shaped European diplomacy for decades.",
        category: "history_figures"
    },
    // --- NATURE & GEOGRAPHY ---
    {
        question: "The 'Milestii Mici' winery, which holds the Guinness World Record for the largest wine collection, is located in which country?",
        options: ["France", "Italy", "Republic of Moldova", "Georgia"],
        answer: "Republic of Moldova",
        explanation: "Correct! Moldova has an incredible wine-making tradition, and its underground galleries stretch for over 200 kilometers.",
        category: "nature_geography"
    },
    {
        question: "The 'Cliffs of Moher', one of Ireland's most visited natural sites, run along the coast of which ocean?",
        options: ["The Atlantic Ocean", "The Indian Ocean", "The Arctic Ocean", "The Pacific Ocean"],
        answer: "The Atlantic Ocean",
        explanation: "Indeed! These dramatic cliffs reach a height of 214 meters and offer breathtaking views of the Irish coast.",
        category: "nature_geography"
    },
    // --- MUSIC ---
    {
        question: "The 'Singing Revolution' was a series of peaceful protests that led to the independence of which three countries?",
        options: ["The Balkans", "The Baltic States", "The Benelux Countries", "Scandinavia"],
        answer: "The Baltic States",
        explanation: "Correct! Estonia, Latvia, and Lithuania used mass singing of national songs to protest against Soviet rule.",
        category: "music"
    },
    {
        question: "Which French singer, known as 'The Little Sparrow', is famous for the iconic song 'La Vie en Rose'?",
        options: ["Edith Piaf", "Dalida", "Mireille Mathieu", "Vanessa Paradis"],
        answer: "Edith Piaf",
        explanation: "Correct! Piaf's music reflected her tragic life, and she remains France's most celebrated national singer.",
        category: "music"
    },
    // --- ART & ARCHITECTURE ---
    {
        question: "The 'Alhambra', a stunning palace and fortress complex that reflects Islamic architecture, is located in which Spanish city?",
        options: ["Seville", "Madrid", "Granada", "Cordoba"],
        answer: "Granada",
        explanation: "Correct! It is one of the best-preserved palaces of the historic Islamic world and a UNESCO World Heritage site.",
        category: "art_architecture"
    },
    {
        question: "The 'Bauhaus' school, which revolutionized 20th-century design and architecture, was founded in which country?",
        options: ["Austria", "Germany", "Netherlands", "Switzerland"],
        answer: "Germany",
        explanation: "Indeed! Founded by Walter Gropius, the Bauhaus style is characterized by functionalism and simple geometric shapes.",
        category: "art_architecture"
    },
    // --- LITERATURE ---
    {
        question: "Who is the author of '1984' and 'Animal Farm', novels that warn against totalitarianism?",
        options: ["Aldous Huxley", "George Orwell", "Ray Bradbury", "H.G. Wells"],
        answer: "George Orwell",
        explanation: "Correct! Orwell was a master of political satire, and terms like 'Big Brother' have entered our everyday language.",
        category: "literature"
    },
    {
        question: "Which French author wrote 'Les Misérables' and 'The Hunchback of Notre-Dame'?",
        options: ["Gustave Flaubert", "Victor Hugo", "Émile Zola", "Alexandre Dumas"],
        answer: "Victor Hugo",
        explanation: "Correct! Hugo was not only a great writer but also a prominent political figure in 19th-century France.",
        category: "literature"
    },
    // --- MYTHOLOGY & FOLKLORE ---
    {
        question: "According to Greek mythology, which hero had to navigate between the sea monsters Scylla and Charybdis?",
        options: ["Achilles", "Odysseus", "Perseus", "Theseus"],
        answer: "Odysseus",
        explanation: "Correct! His ten-year journey home after the Trojan War is the subject of Homer's epic poem, the 'Odyssey'.",
        category: "mythology_folklore"
    },
    {
        question: "The 'Loch Ness Monster', affectionately known as 'Nessie', is a famous piece of folklore from which part of the UK?",
        options: ["Wales", "Scotland", "England", "Cornwall"],
        answer: "Scotland",
        explanation: "Indeed! While scientists have found no evidence of Nessie, the legend brings thousands of tourists to the Scottish Highlands every year.",
        category: "mythology_folklore"
    },
    // --- LIFESTYLE & POP ---
    {
        question: "Which Italian city is the birthplace of the 'Pizza Margherita', named after a queen in 1889?",
        options: ["Rome", "Milan", "Naples", "Florence"],
        answer: "Naples",
        explanation: "Correct! The colors of the pizza (red tomato, white mozzarella, green basil) were meant to represent the Italian flag.",
        category: "lifestyle_pop"
    },
    {
        question: "The 'Champions League' final is the most-watched annual sporting event in Europe. In which sport is it played?",
        options: ["Rugby", "Football (Soccer)", "Basketball", "Tennis"],
        answer: "Football (Soccer)",
        explanation: "Exactly! It brings together the top-tier clubs from all over Europe in a high-stakes competition.",
        category: "lifestyle_pop"
    },
    // --- NATURE & GEOGRAPHY ---
    {
        question: "Mount Olympus, the legendary home of the Twelve Olympians, is the highest mountain in which country?",
        options: ["Italy", "Turkey", "Greece", "Bulgaria"],
        answer: "Greece",
        explanation: "Correct! In mythology, it was the sanctuary of the gods, but today it is a popular destination for hikers.",
        category: "nature_geography"
    },
    {
        question: "The 'Białowieża Forest', home to the European bison, is a vast primeval forest located on the border of Belarus and...?",
        options: ["Ukraine", "Lithuania", "Poland", "Slovakia"],
        answer: "Poland",
        explanation: "Correct! It is one of the last and largest remaining parts of the immense primeval forest that once stretched across the European Plain.",
        category: "nature_geography"
    },
    // --- HISTORY & FIGURES ---
    {
        question: "Which 1957 treaty established the European Economic Community, the predecessor of today's European Union?",
        options: ["Treaty of Versailles", "Treaty of Rome", "Treaty of Paris", "Treaty of Maastricht"],
        answer: "Treaty of Rome",
        explanation: "Correct! It was signed by Belgium, France, Italy, Luxembourg, the Netherlands, and West Germany.",
        category: "history_figures"
    },
    {
        question: "Who was the 'Maid of Orléans', the French national heroine who led armies during the Hundred Years' War?",
        options: ["Catherine de' Medici", "Joan of Arc", "Marie Antoinette", "Charlotte Corday"],
        answer: "Joan of Arc",
        explanation: "Indeed! She was burned at the stake at age 19 but later became a patron saint of France.",
        category: "history_figures"
    },
    // --- SCIENCE & INNOVATION ---
    {
        question: "Which polymath from the Renaissance era sketched flying machines and tanks centuries before they were actually built?",
        options: ["Michelangelo", "Raphael", "Leonardo da Vinci", "Donatello"],
        answer: "Leonardo da Vinci",
        explanation: "Correct! Leonardo was a genius of both art and science, treating them as part of the same investigation of nature.",
        category: "science_innovation"
    },
    {
        question: "The 'Spotify' music streaming service, which changed how the world listens to music, was founded in which country?",
        options: ["USA", "Sweden", "Finland", "Germany"],
        answer: "Sweden",
        explanation: "Correct! Founded in 2006, Spotify has become the largest music streaming service provider in the world.",
        category: "science_innovation"
    },
    // --- MYTHOLOGY & FOLKLORE ---
    {
        question: "The 'Witcher' book series, which inspired the famous video games and TV show, is based on the folklore of which country?",
        options: ["Czech Republic", "Poland", "Hungary", "Russia"],
        answer: "Poland",
        explanation: "Correct! Author Andrzej Sapkowski drew heavily from Slavic mythology to create the world of Geralt of Rivia.",
        category: "mythology_folklore"
    },
    {
        question: "In Romanian folklore, what is the name of the white-clad female spirits who dance in circles and can enchant men?",
        options: ["Iele", "Vampires", "Werewolves", "Strigoi"],
        answer: "Iele",
        explanation: "Correct! According to legend, if you see them dancing, you shouldn't approach them, or you might fall under their spell.",
        category: "mythology_folklore"
    },
    // --- MUSIC ---
    {
        question: "Which Polish composer was famous for his expressive piano works and is buried in Paris, though his heart is in Warsaw?",
        options: ["Franz Liszt", "Frédéric Chopin", "Sergei Rachmaninoff", "Pyotr Tchaikovsky"],
        answer: "Frédéric Chopin",
        explanation: "Indeed! Chopin's music is a source of great national pride for Poland, often featuring Polish folk elements.",
        category: "music"
    },
    {
        question: "The 'Vienna Philharmonic' New Year's Concert is a world-famous event. In which historic venue does it take place?",
        options: ["The Opera House", "The Musikverein", "The Hofburg Palace", "Schönbrunn Palace"],
        answer: "The Musikverein",
        explanation: "Correct! It is one of the most-watched classical music events, broadcast to millions of people worldwide.",
        category: "music"
    },
    // --- ART & ARCHITECTURE ---
    {
        question: "The 'Atomium', a landmark building representing a giant iron crystal, was built for the 1958 World's Expo in which city?",
        options: ["Paris", "Berlin", "Brussels", "Luxembourg"],
        answer: "Brussels",
        explanation: "Correct! It was designed to represent the 'atomic age' and the peaceful use of nuclear energy.",
        category: "art_architecture"
    },
    {
        question: "Which Dutch painter is famous for 'The Night Watch', a massive group portrait of a city guard?",
        options: ["Vincent van Gogh", "Rembrandt van Rijn", "Johannes Vermeer", "Piet Mondrian"],
        answer: "Rembrandt van Rijn",
        explanation: "Indeed! Rembrandt was a master of 'chiaroscuro' (the use of strong light and shadows) in his paintings.",
        category: "art_architecture"
    }
];

// Logica Aplicatiei
let questions = [];
let currentIndex = 0;
let score = 0;

// Amestecam intrebarile la fiecare pornire pentru diversitate
function shuffleQuestions() {
    questions = [...allQuestions].sort(() => Math.random() - 0.5).slice(0, 30);
}

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options');
const questionImage = document.getElementById('question-image');
const explanationContainer = document.getElementById('explanation-container');
const explanationText = document.getElementById('explanation-text');
const nextBtn = document.getElementById('next-btn');
const currentIndexEl = document.getElementById('current-index');
const scoreEl = document.getElementById('score');

function showQuestion() {
    explanationContainer.classList.add('hidden');
    const q = questions[currentIndex];
    questionText.innerText = q.question;
    currentIndexEl.innerText = currentIndex + 1;
    
    // Imaginea locala bazata pe categorie
    questionImage.src = `images/${q.category}.jpg`;

    optionsContainer.innerHTML = '';
    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(btn, opt);
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(selectedBtn, selectedOption) {
    const q = questions[currentIndex];
    const allButtons = optionsContainer.querySelectorAll('button');
    allButtons.forEach(btn => btn.disabled = true);

    if (selectedOption === q.answer) {
        selectedBtn.classList.add('correct');
        score++;
        scoreEl.innerText = score;
        explanationText.innerHTML = `<strong>Correct!</strong> ${q.explanation}`;
    } else {
        selectedBtn.classList.add('wrong');
        allButtons.forEach(btn => {
            if(btn.innerText === q.answer) btn.classList.add('correct');
        });
        explanationText.innerHTML = `<strong>Not quite...</strong> ${q.explanation}`;
    }
    explanationContainer.classList.remove('hidden');
}

nextBtn.onclick = () => {
    currentIndex++;
    if (currentIndex < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
};

function showResults() {
    document.getElementById('quiz').classList.add('hidden');
    document.getElementById('result-screen').classList.remove('hidden');
    document.getElementById('final-score').innerText = score;
}

// Initializare
shuffleQuestions();
showQuestion();