// Testi del sito, IT ed EN con la stessa forma. Le voci delle competenze sono [nome, livello?, { periodo: nota }?, battuta?]: livello in stelle 1-5, per le lingue la scala europea (B2).
const T = {
  it: {
    ui: {
      n_home: "Home", n_ct: "Contatti", n_cv: "Curriculum", n_sk: "Competenze", n_ed: "Istruzione", n_pe: "Percorso",
      motto: "Punta in alto e vai oltre",
      det: "Dettagli", nome: "Nome", eta: "Età", pos: "Posizione", about: "Su di me",
      langBtn: "English",
      aboutText: [
        "Trovo soluzioni, mi innamoro dei problemi a cui lavoro, mi impegno a guardarli sempre da prospettive diverse, vedo la programmazione come il mio strumento principale, ma non vorrei limitarmi ad essere un programmatore: mi affascina piuttosto tutto il processo ingegneristico che si cela dietro il software.",
        "Cerco sempre di essere molto attento alla cura delle piccole cose, d'altronde il diavolo sta nei dettagli.",
        "Adoro lavorare in gruppo, organizzare il mio lavoro integrandolo in un ambiente di collaborazione, coordinare i miei compagni, cercare insieme nuove soluzioni e modi di implementarle, credo sia l'unico modo per affrontare problemi molto complessi; da soli si può fare tanto, ma collaborando si può fare molto di più, nonostante alcune volte richieda più impegno."
      ],
      ctText: "Se mi scrivi una e-mail, oppure mi mandi un messaggio su WhatsApp, risponderò il prima possibile.",
      mailPers: "E-mail personale", mailWork: "E-mail di lavoro", wa: "WhatsApp",
      cvDl: "Scarica PDF",
      cvMissing: "Il PDF del curriculum aggiornato arriverà presto. Intanto puoi leggere la versione precedente su Google Docs.",
      cvGdoc: "Apri il curriculum su Google Docs",
      skQuote: "“I due giorni più importanti della tua vita sono: il giorno in cui nasci, ed il giorno in cui capisci il perché.” — Mark Twain",
      edQuote: "“Vivi come se dovessi morire domani. Impara come se dovessi vivere per sempre.” — Mahatma Gandhi",
      peQuote: "Quello che il curriculum non dice: da dove vengo, cosa ho imparato strada facendo e cosa mi porto dietro.",
      learn: "Cosa ho imparato",
      studyProj: "Progetti di studio", styleEx: "Esercizi di stile",
      certTitle: "Certificazioni Cisco Networking Academy",
      stylish: "and be stylish",
      skPath: "Il mio percorso",
      skLegend: "Stelle: quanto mi sento sicuro oggi, da 1 a 5. Qui solo dal 3 in su, il resto è in “Il mio percorso”.",
      skLegendPath: "Tutte le competenze, divise per il periodo in cui le ho usate.",
      periods: { sup: "Superiori", uni: "Università", lav: "Lavoro" },
      tabs: { langs: "Linguaggi", fw: "Framework", devops: "DevOps, qualità e sicurezza", tools: "Strumenti", os: "Sistemi operativi", spoken: "Lingue" }
    },
    skills: {
      langs: [
        ["Python", 4, { uni: "Dal 2021, primo anno: Hand-chess, i bot Discord e Mr.-White." }, "Lo uso ancora per i miei progetti."],
        ["Java", 4, { sup: "2019/20, le basi.", uni: "2022/23, rifatto a fondo: ho imparato a progettare il codice per progetti grandi.", lav: "Dal 2025 nei microservizi Spring Boot." }, "Un grande evergreen della programmazione."],
        ["JavaScript", 4, { sup: "2020/21, il primo approccio.", uni: "2023/24, il front-end Vue di WasaPhoto.", lav: "Ogni giorno con Vue e Nuxt." }],
        ["C++", 2, { sup: "2018/19, fuori programma: GUI e gestione della memoria.", uni: "Scacchi client-server con wxWidgets (L'ingegneria della scacchiera)." }, "Da qualche anno lo uso poco."],
        ["HTML", 3, { sup: "2020/21, Istituto Verdi: il sito di un ospedale per la maturità.", lav: "Nei template dei micro front-end." }],
        ["SQL", 3, { sup: "2020/21, il primo approccio.", uni: "L'esame di basi di dati.", lav: "Ho insegnato basi di dati al CNOS (2024/25), e oggi lo uso ogni giorno in Sytel." }],
        ["CSS", 3, { sup: "2020/21, insieme a HTML.", lav: "Ogni giorno sui micro front-end." }],
        ["Go", 2, { uni: "2023/24, il back-end di WasaPhoto." }],
        ["C#", 2, { uni: "Estate 2022, corso Randstad su C# e ASP.NET." }, "Lo uso poco ormai."],
        ["PHP", 1, { sup: "2020/21, insieme al web." }, "È da tanto che non lo tocco."]
      ],
      fw: [
        ["Vue 3 e Nuxt 3", 4, { uni: "2023/24, Vue per il front-end di WasaPhoto.", lav: "Dal 2025, con Nuxt, ci sviluppo i micro front-end in Sytel." }],
        ["Spring Boot", 3, { lav: "Dal 2025, microservizi con API REST: sono passato al back-end per curiosità." }],
        ["Kafka", 3, { lav: "Microservizi che comunicano attraverso i topic." }]
      ],
      devops: [
        ["Git (GitHub, GitLab)", 4, { uni: "GitHub, per i progetti d'università e personali.", lav: "GitLab, per merge e versioni dei microservizi, tra IntelliJ e l'interfaccia web." }, "Puoi permetterti di non conoscerlo solo se programmi snake sul tuo pc tutto in una notte."],
        ["Jenkins", 3, { lav: "Quasi ogni giorno rilascio nuove versioni dei microservizi che seguo, con le pipeline sui vari ambienti." }, "Una pipeline che non fallisce mai o è perfetta o non controlla niente."],
        ["SonarQube", 3, { lav: "Nella pipeline di ogni rilascio segnala lo stato del codice. Se non passa, il rilascio si ferma e mi documento sui problemi segnalati." }, "Non dice se il codice è giusto, dice quanto è curato: due cose diverse, meglio non confonderle."],
        ["StackRox", 3, { lav: "Analizza le immagini dei microservizi e segnala le CVE. Se emergono anomalie la pipeline fallisce, e mi documento per risolverle prima del rilascio." }, "Il codice può essere perfetto e la vulnerabilità arrivare comunque dalle dipendenze: per questo si scansiona anche ciò che non hai scritto tu."],
        ["Docker Desktop", 3, { lav: "Avvio in locale microservizi, database e Kafka per sviluppare e provare, e costruisco le immagini dei microservizi." }],
        ["OpenShift (Kubernetes)", 3, { lav: "Quando un microservizio non si comporta come dovrebbe: leggo i log, sistemo le config map, riavvio i pod." }]
      ],
      tools: [
        ["Visual Studio Code", 4, { sup: "Il primo editor che ho usato.", uni: "Ho provato altri IDE più 'specifici', Eclipse e Spyder, ma non mi hanno convinto.", lav: "Spesso in parallelo a IntelliJ." }, "La mia prima dama al ballo, e balliamo ancora."],
        ["IntelliJ", 4, { uni: "Funzione 'Code With Me', per lavorare in sincrono su Discord con Daniele.", lav: "Per Java in azienda." }, "Comodo, e gestisce bene Git."],
        ["Assistenti AI (ChatGPT, …)", 4, { uni: "Per spiegazioni e bug, il naturale successore di StackOverflow, che merita una menzione d'onore.", lav: "Dalla chat agli agenti: per le cose che non conviene imparare a memoria, per consultare e studiare specifiche lunghe, e per gestire fogli di calcolo grandi o con molti fogli." }, "Segretari Artificiali."],
        ["DBeaver", 3, { lav: "Per la gestione dei database dei microservizi." }],
        ["Postman", 3, { lav: "Per provare le API REST dei microservizi." }],
        ["Offset Explorer", 3, { lav: "Per gestire i topic Kafka." }],
        ["GitHub Desktop", 3, { lav: "Per i repository su GitHub: commit, branch e modifiche a colpo d'occhio." }],
        ["WinMerge", 3, { lav: "Quando serve confrontare file e cartelle a mano." }],
        ["Office, Outlook e Teams", 3, { lav: "Per leggere specifiche e documenti, gestire fogli di calcolo e aggiornare test list e report. Outlook e Teams per mail e comunicazione." }],
        ["Markdown", 3, { uni: "Scoperto per scrivere documenti.", lav: "Per appunti e specifiche tecniche." }, "È comodissimo."],
        ["LaTeX", 2, { uni: "Per scrivere documenti." }],
        ["Figma", 2, { uni: "Per i mock-up.", lav: "Per abbozzare le schermate dei micro front-end prima di svilupparle." }],
        ["Cisco Packet Tracer", 2, { sup: "2020/21, ci ho progettato la rete di Istituto Verdi (vedi Istruzione)." }],
        ["Photoshop e Paint 3D", 2, { sup: "Il lato creativo, a scuola.", uni: "E ancora all'università." }]
      ],
      os: [
        ["Windows", 4, { sup: "Da sempre.", uni: "In dual boot: su Windows la mia parte gamer, su Linux (varie distro) i progetti accademici, i file di studio e i progetti personali.", lav: "Lo monta il pc aziendale, quindi si ritrova ancora a essere il mio sistema dominante." }],
        ["Linux (EndeavourOS, Ubuntu, WSL)", 3, { uni: "Soprattutto EndeavourOS, basata su Arch e configurata con Hyprland, dopo essere passato da Debian e Ubuntu. Il sistema è sempre un po' rotto, passi ore su file di configurazione che capisci il giusto, e impari solo la punta dell'iceberg. Sei felice e lo sai.", lav: "Ubuntu, soprattutto con WSL su Windows." }, "Se guardi troppo a lungo nell'abisso, ci trovi un file .conf di Arch. E poi esclami: yay!"]
      ],
      spoken: [
        ["Italiano", "Madrelingua"],
        ["Inglese", "B2", { sup: "Certificazione Cambridge.", uni: "Serie e libri in lingua, documentazione accademica e non, alcuni esami e presentazioni in inglese.", lav: "Mi tengo in allenamento con serie e documentazione tecnica; nel parlato ho perso un po' di fluenza." }]
      ]
    },
    school: [
      { title: "Università La Sapienza", place: "Roma", when: "Settembre 2021 – Marzo 2025", degree: "Laurea Triennale in Informatica (L-31) · 110/110 e lode" },
      { title: "Carlo e Nello Rosselli", place: "Aprilia", when: "Settembre 2016 – Giugno 2021", degree: "Diploma IT, Informatica · 100/100",
        certs: ["IT Essentials: PC Hardware and Software", "CCNA R&S: Introduction to Networks", "Entrepreneurship", "Cybersecurity Essentials"] }
    ],
    projects: {
      study: [
        { id: "storia", name: "Storia italiana recente", text: "Progetto personale (dicembre 2026), nato dalla curiosità per la storia italiana recente: un archivio di casi con linea del tempo, nomi che ritornano e temi in comune. Pubblico solo fatti verificati su fonti citate. È anche il mio campo di prova: inseguendo una curiosità ho imparato a lavorare con Claude Code, affidando ad agenti AI la ricerca e la verifica delle fonti, una per una. Sito statico in JavaScript, con test in Node e Python." },
        { id: "handchess", name: "Hand-chess", text: "Tesi, nata dal tirocinio interno alla Sapienza con la prof.ssa Maria De Marsico. Scacchi controllati con i gesti della mano, con MediaPipe, in Python." },
        { id: "juno", name: "JUno", text: "Uno in Java con MVC e Observer, Swing, audio e animazioni." },
        { id: "ingegneria", name: "L'ingegneria della scacchiera", text: "Scacchi client-server in C++ con wxWidgets, PostgreSQL, Redis e Stockfish. Con Daniele Venturini." },
        { id: "verdi", name: "Istituto Verdi", text: "Sito di un ospedale per la maturità, con tutta l'architettura di rete in Cisco Packet Tracer." },
        { id: "wasa", name: "WasaPhoto", text: "Progetto per l'esame di Web and Software Architecture (2023/24): app per condividere foto, back-end in Go e front-end in Vue." }
      ],
      style: [
        { id: "discord", name: "Bot Discord", text: "Fatti al secondo anno di università per semplificarmi la vita giocando con gli amici su Discord (Python)." },
        { id: "mrwhite", name: "Mr.-White", text: "Creato per giocare insieme a una cena tra amici (Python, dicembre 2024)." }
      ]
    },
    journey: [
      { when: "2018/19 · 3º anno di superiori", title: "C++ oltre il programma", fact: "GUI e gestione della memoria, curiosando fuori dal programma.", learn: "La curiosità è il motore, i fuori programma il percorso, i km fatti in più la lezione." },
      { when: "2020/21 · 5º anno di superiori", title: "Il web e il diploma", fact: "HTML, CSS, JavaScript, SQL e PHP. Per la maturità Istituto Verdi, con tutta la rete progettata in Cisco Packet Tracer. Diploma al Carlo e Nello Rosselli.", learn: "La programmazione come gioco intellettuale: nell'informatica c'è sempre una strada, trovala." },
      { when: "Settembre 2021", title: "Inizio del corso di laurea in Informatica, Sapienza", fact: "Python al 1º anno, Java al 2º, basi di dati, ingegneria del software.", learn: "Nell'informatica c'è sempre una strada, ma ci sono strade migliori. L'analisi è il processo più importante, la conoscenza ti dà accesso a strade più eleganti." },
      { when: "Estate 2022", title: "Corso Randstad su C# e ASP.NET", fact: "Corso professionalizzante gratuito. Ho messo subito in chiaro che prima volevo laurearmi. Mi è rimasto un framework nuovo, imparato in un'estate senza lezioni.", learn: "Dire chiaramente le proprie priorità, subito, evita problemi dopo." },
      { when: "Ottobre 2024 – giugno 2025", title: "Formatore di informatica, CNOS FAP Gerini", fact: "Informatica di base a classi di 1º e 2º anno di formazione professionale e basi di dati a una 4ª. Ho iniziato mentre scrivevo la tesi.", learn: "Bisogna saper interfacciarsi con tutti." },
      { when: "28 marzo 2025", title: "La laurea in Informatica", fact: "Tesi su Hand-chess, scritta mentre insegnavo al CNOS.", learn: "Un lavoro lungo si regge sulle piccole cose fatte bene." },
      { when: "Luglio 2025 – oggi", title: "Full stack junior developer, Sytel Reply Roma", fact: "Entrato come sviluppatore front-end (micro front-end con Vue 3 e Nuxt 3), per curiosità sono passato anche al back-end con i microservizi Spring Boot. Progetti per clienti come Poste Italiane.", learn: "Avere colleghi brillanti ti permette di brillare a tua volta. E la curiosità, anche qui, apre porte." }
    ]
  },

  en: {
    ui: {
      n_home: "Home", n_ct: "Contacts", n_cv: "Resume", n_sk: "Skills", n_ed: "Education", n_pe: "Journey",
      motto: "Dream big, achieve bigger",
      det: "Details", nome: "Name", eta: "Age", pos: "My location", about: "About me",
      langBtn: "Italiano",
      aboutText: [
        "I find solutions, I fall in love with the problems I work on, and I’m committed to always viewing them from different perspectives. I see programming as my main tool, but I don’t want to limit myself to just being a programmer: I’m fascinated by the entire engineering process behind the software.",
        "I always strive to pay attention to the smallest things - after all, the devil is in the details.",
        "I love working in teams, organizing my work within a collaborative environment, coordinating with my colleagues, and finding new solutions together and ways to implement them. I believe it’s the only way to tackle very complex problems; alone, you can do a lot, but by collaborating, you can achieve much more, even if it sometimes requires more effort."
      ],
      ctText: "If you write me an email or a WhatsApp message, I'll do my best to reply as fast as possible.",
      mailPers: "Personal e-mail", mailWork: "Work e-mail", wa: "WhatsApp",
      cvDl: "Download PDF",
      cvMissing: "The updated resume PDF is coming soon. Meanwhile you can read the previous version on Google Docs.",
      cvGdoc: "Open the resume on Google Docs",
      skQuote: "“The two most important days in your life are the day you are born and the day you find out why.” — Mark Twain",
      edQuote: "“Live as if you were to die tomorrow. Learn as if you were to live forever.” — Mahatma Gandhi",
      peQuote: "What the resume doesn't say: where I come from, what I learned along the way and what I carry with me.",
      learn: "What I learned",
      studyProj: "Study projects", styleEx: "Style exercises",
      certTitle: "Cisco Networking Academy certifications",
      stylish: "and be stylish",
      skPath: "My journey",
      skLegend: "Stars: how confident I feel today, from 1 to 5. Only 3 and up here, the rest is in “My journey”.",
      skLegendPath: "Every skill, grouped by the period I used it in.",
      periods: { sup: "High school", uni: "University", lav: "Work" },
      tabs: { langs: "Coding languages", fw: "Frameworks", devops: "DevOps, quality & security", tools: "Tools", os: "Operating systems", spoken: "Languages" }
    },
    skills: {
      langs: [
        ["Python", 4, { uni: "Since 2021, my first year: Hand-chess, the Discord bots and Mr.-White." }, "I still use it for my own projects."],
        ["Java", 4, { sup: "2019/20, the basics.", uni: "2022/23, again in depth: I learned to design code for big projects.", lav: "Since 2025 in the Spring Boot microservices." }, "A true evergreen of programming."],
        ["JavaScript", 4, { sup: "2020/21, my first contact.", uni: "2023/24, the Vue front end of WasaPhoto.", lav: "Every day with Vue and Nuxt." }],
        ["C++", 2, { sup: "2018/19, beyond the syllabus: GUIs and memory management.", uni: "Client-server chess with wxWidgets (Chessboard engineering)." }, "I haven't used it much for a few years."],
        ["HTML", 3, { sup: "2020/21, Istituto Verdi: a hospital website for my final exam.", lav: "In the micro front-end templates." }],
        ["SQL", 3, { sup: "2020/21, my first contact.", uni: "The databases exam.", lav: "I taught databases at CNOS (2024/25), and today I use it every day at Sytel." }],
        ["CSS", 3, { sup: "2020/21, together with HTML.", lav: "Every day on the micro front-ends." }],
        ["Go", 2, { uni: "2023/24, the WasaPhoto back end." }],
        ["C#", 2, { uni: "Summer 2022, Randstad course on C# and ASP.NET." }, "I rarely use it now."],
        ["PHP", 1, { sup: "2020/21, along with the web." }, "I haven't touched it in a long time."]
      ],
      fw: [
        ["Vue 3 and Nuxt 3", 4, { uni: "2023/24, Vue for the WasaPhoto front end.", lav: "Since 2025, with Nuxt, I build the micro front-ends at Sytel." }],
        ["Spring Boot", 3, { lav: "Since 2025, microservices with REST APIs: I moved to the back end out of curiosity." }],
        ["Kafka", 3, { lav: "Microservices that talk through topics." }]
      ],
      devops: [
        ["Git (GitHub, GitLab)", 4, { uni: "GitHub, for university and personal projects.", lav: "GitLab, for merges and versions of the microservices, through IntelliJ and the web interface." }, "You can get away without it only if you code snake on your PC in one night."],
        ["Jenkins", 3, { lav: "Almost every day I release new versions of the microservices I look after, through the pipelines across environments." }, "A pipeline that never fails is either perfect or checking nothing."],
        ["SonarQube", 3, { lav: "In every release pipeline it reports the state of the code. If it doesn't pass, the release stops and I dig into the reported issues." }, "It doesn't tell you whether the code is right, it tells you how well kept it is: two different things, better not to mix them up."],
        ["StackRox", 3, { lav: "It scans the microservice images and reports CVEs. If anomalies show up the pipeline fails, and I dig in to fix them before the release." }, "Your code can be perfect and the vulnerability still come from the dependencies: that's why you scan what you didn't write too."],
        ["Docker Desktop", 3, { lav: "I run microservices, databases and Kafka locally to develop and test, and I build the microservice images." }],
        ["OpenShift (Kubernetes)", 3, { lav: "When a microservice doesn't behave as it should: I read the logs, fix the config maps, restart the pods." }]
      ],
      tools: [
        ["Visual Studio Code", 4, { sup: "The first editor I used.", uni: "I tried more 'specific' IDEs, Eclipse and Spyder, but they didn't win me over.", lav: "Often side by side with IntelliJ." }, "My first dance partner at the ball, and we're still dancing."],
        ["IntelliJ", 4, { uni: "The 'Code With Me' feature, to work in sync over Discord with Daniele.", lav: "For Java at work." }, "Comfortable, and it handles Git well."],
        ["AI assistants (ChatGPT, …)", 4, { uni: "For explanations and bugs, the natural successor of StackOverflow, which deserves an honourable mention.", lav: "From chat to agents: for the things not worth memorizing, for consulting and studying long specifications, and for handling large spreadsheets or ones with many sheets." }, "Artificial secretaries."],
        ["DBeaver", 3, { lav: "To manage the microservices' databases." }],
        ["Postman", 3, { lav: "To try out the microservices' REST APIs." }],
        ["Offset Explorer", 3, { lav: "To manage Kafka topics." }],
        ["GitHub Desktop", 3, { lav: "For the repositories on GitHub: commits, branches and changes at a glance." }],
        ["WinMerge", 3, { lav: "When I need to compare files and folders by hand." }],
        ["Office, Outlook and Teams", 3, { lav: "To read specifications and documents, handle spreadsheets and update test lists and reports. Outlook and Teams for email and communication." }],
        ["Markdown", 3, { uni: "Discovered to write documents.", lav: "For notes and technical specs." }, "It's really handy."],
        ["LaTeX", 2, { uni: "To write documents." }],
        ["Figma", 2, { uni: "For mock-ups.", lav: "To sketch the micro front-end screens before building them." }],
        ["Cisco Packet Tracer", 2, { sup: "2020/21, I designed the Istituto Verdi network with it (see Education)." }],
        ["Photoshop and Paint 3D", 2, { sup: "The creative side, at school.", uni: "And again at university." }]
      ],
      os: [
        ["Windows", 4, { sup: "Always.", uni: "Dual boot: Windows for my gamer side, Linux (various distros) for university projects, study files and personal projects.", lav: "It's what the company PC runs, so it's still my dominant system." }],
        ["Linux (EndeavourOS, Ubuntu, WSL)", 3, { uni: "Mostly EndeavourOS, Arch-based and set up with Hyprland, after going through Debian and Ubuntu. The system is always a bit broken, you spend hours on config files you only half understand, and you learn just the tip of the iceberg. I loved it.", lav: "Ubuntu, mostly through WSL on Windows." }, "If you gaze long into the abyss, you find an Arch .conf file. And then you shout: yay!"]
      ],
      spoken: [
        ["Italian", "Native"],
        ["English", "B2", { sup: "Cambridge certificate.", uni: "TV series and books in English, academic and other documentation, some exams and presentations in English.", lav: "I keep in practice with TV series and technical documentation; my speaking has lost a bit of fluency." }]
      ]
    },
    school: [
      { title: "Sapienza University", place: "Rome", when: "September 2021 – March 2025", degree: "BSc in Computer Science (L-31) · 110/110 cum laude" },
      { title: "Carlo e Nello Rosselli", place: "Aprilia", when: "September 2016 – June 2021", degree: "IT high-school diploma, Computer Science · 100/100",
        certs: ["IT Essentials: PC Hardware and Software", "CCNA R&S: Introduction to Networks", "Entrepreneurship", "Cybersecurity Essentials"] }
    ],
    projects: {
      study: [
        { id: "storia", name: "Recent Italian history", text: "Personal project (December 2026), born from my curiosity about recent Italian history: an archive of cases with a timeline, recurring names and shared themes. I only publish facts verified against cited sources. It's also my testing ground: following a curiosity, I learned to work with Claude Code, letting AI agents search for and check the sources, one by one. Static site in JavaScript, with tests in Node and Python." },
        { id: "handchess", name: "Hand-chess", text: "My thesis, born from an internal internship at Sapienza with Prof. Maria De Marsico. Chess controlled with hand gestures, using MediaPipe, in Python." },
        { id: "juno", name: "JUno", text: "Uno in Java with MVC and Observer, Swing, audio and animations." },
        { id: "ingegneria", name: "Chessboard engineering", text: "Client-server chess in C++ with wxWidgets, PostgreSQL, Redis and Stockfish. With Daniele Venturini." },
        { id: "verdi", name: "Istituto Verdi", text: "A hospital website for my high-school final exam, with the whole network architecture in Cisco Packet Tracer." },
        { id: "wasa", name: "WasaPhoto", text: "Project for the Web and Software Architecture exam (2023/24): a photo-sharing app, back end in Go and front end in Vue." }
      ],
      style: [
        { id: "discord", name: "Discord bots", text: "Made in my second year of university to make life easier while gaming with friends on Discord (Python)." },
        { id: "mrwhite", name: "Mr.-White", text: "Made to play together at a dinner with friends (Python, December 2024)." }
      ]
    },
    journey: [
      { when: "2018/19 · 3rd year of high school", title: "C++ beyond the syllabus", fact: "GUIs and memory management, exploring beyond the syllabus.", learn: "Curiosity is the engine, going off-syllabus is the road, the extra miles are the lesson." },
      { when: "2020/21 · 5th year of high school", title: "The web and the diploma", fact: "HTML, CSS, JavaScript, SQL and PHP. For the final exam, Istituto Verdi, with the whole network designed in Cisco Packet Tracer. Diploma at Carlo e Nello Rosselli.", learn: "Programming as an intellectual game: in computer science there is always a way, find it." },
      { when: "September 2021", title: "Starting my Computer Science degree, Sapienza", fact: "Python in the 1st year, Java in the 2nd, databases, software engineering.", learn: "In computer science there is always a way, but some ways are better. Analysis is the most important step, and knowledge opens up more elegant ways." },
      { when: "Summer 2022", title: "Randstad course on C# and ASP.NET", fact: "A free professional training course. I made it clear right away that I wanted to graduate first. I came away with a new framework, learned in a summer without classes.", learn: "Stating your priorities clearly, right away, avoids trouble later." },
      { when: "October 2024 – June 2025", title: "Computer science trainer, CNOS FAP Gerini", fact: "Basic computer science for 1st and 2nd year vocational training classes and databases for a 4th year class. I started while writing my thesis.", learn: "You have to be able to connect with everyone." },
      { when: "28 March 2025", title: "My Computer Science degree", fact: "Thesis on Hand-chess, written while I was teaching at CNOS.", learn: "A long piece of work stands on small things done well." },
      { when: "July 2025 – today", title: "Full stack junior developer, Sytel Reply Roma", fact: "I joined as a front-end developer (micro front-ends with Vue 3 and Nuxt 3), and out of curiosity I moved into the back end too, with Spring Boot microservices. Projects for clients such as Poste Italiane.", learn: "Brilliant colleagues let you shine in turn. And curiosity, here too, opens doors." }
    ]
  }
};

// Link e immagini dei progetti, uguali in tutte le lingue.
const MEDIA = {
  // il link apre il sito: quello del repo sarebbe troppo lungo da mostrare accanto al titolo su mobile
  storia: { link: "https://luigidannibale.github.io/progetto-ricerca-storia-italiana/#scrivania", imgs: ["1", "2", "3"].map((n) => "img/Storia/" + n + ".png") },
  handchess: { link: "docs/Hand_chess_tesi.pdf", imgs: ["1", "2", "3", "4", "5", "61"].map((n) => "img/Hand-chess/" + n + ".png") },
  juno: { link: "https://github.com/luigidannibale/JUno-project", imgs: ["1", "2", "3", "4", "5", "6"].map((n) => "img/Juno/" + n + ".png") },
  ingegneria: { link: "https://github.com/luigidannibale/Ingegneria-del-software", imgs: ["play", "watch", "loading", "ambiente_software"].map((n) => "img/Ingegneria/" + n + ".png") },
  verdi: { link: "https://github.com/luigidannibale/Istituto-Verdi-Website", links: ["https://luigidannibale.altervista.org/"], imgs: ["home", "contatti", "prestazioni", "prestazione"].map((n) => "img/Istituto Verdi/" + n + ".png") },
  wasa: { link: "https://github.com/luigidannibale/Wasa", imgs: ["1", "2", "3"].map((n) => "img/WasaPhoto/" + n + ".png") },
  discord: { link: "https://github.com/luigidannibale/Discord-bot-services", imgs: [] },
  mrwhite: { link: "https://github.com/luigidannibale/Mr.-White", imgs: [] }
};

if (typeof module !== "undefined") module.exports = Object.assign(T, { MEDIA });
