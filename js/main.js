/* =========================================================
   FLORENTIN ROBERGE · Main JS
   i18n · theme toggle · mobile nav · modal gallery
   ========================================================= */

'use strict';

/* ── TRANSLATIONS ─────────────────────────────────────── */
const i18n = {
  fr: {
    nav_about:       "À propos",
    nav_skills:      "Compétences",
    nav_exp:         "Expériences",
    nav_portfolio:   "Portfolio",
    nav_contact:     "Contact",

    hero_eyebrow:    "Game Developer",
    hero_subtitle:   "Développeur Gameplay Unity / Godot / C#",
    hero_desc:       "6+ ans d'expérience · Mobile · VR · Multijoueur · Shaders · Modding · Outils",
    hero_cta_portfolio: "Voir le Portfolio",
    hero_cta_cv:     "Télécharger le CV",
    hero_cta_contact:"Contact",

    about_title:     "À propos",
    about_p1:        "Développeur Unity / C# depuis plus de 6 ans, je travaille sur des jeux vidéo en tous genres, des jeux mobiles AAA à la VR en passant par le multijoueur et les prototypes techniques. Chaque projet m'a appris quelque chose de différent et m'a fait explorer de nouvelles techniques, et c'est exactement ça qui me motive.",
    about_p2:        "Je suis polyvalent : gameplay, intégration graphique, création d'outils, optimisation mobile, shaders temps réel... J'aime résoudre des problèmes concrets et construire des systèmes solides. J'ai aussi dirigé une équipe de 9 personnes comme chef de projet, et j'enseigne la programmation et le game design à des jeunes chez Studio XP. Cette expérience m'a appris à expliquer clairement un concept technique et à choisir la solution la plus simple qui répond au besoin.",
    about_p3:        "Passionné de jeux vidéo, de musique electro et d'animés, de modding et streaming, j'ai toujours un projet personnel qui tourne en arrière plan.",
    about_stat1_title: "6+ ans",
    about_stat1_desc:  "d'expérience Unity",
    about_stat2_title: "International",
    about_stat2_desc:  "Équipes FR & EN",
    about_stat3_title: "AAA Mobile",
    about_stat3_desc:  "Heroes of Mavia",
    about_stat4_title: "VR",
    about_stat4_desc:  "Enigmagic × Cyberith",

    skills_title:    "Compétences",
    skills_engines:  "Moteurs",
    skills_languages:"Langages",
    skills_domains:  "Domaines",
    skills_tools:    "Outils",

    domain_gameplay: "Gameplay Programming",
    domain_vfx:      "VFX & Shaders",
    domain_tools:    "Tool Development",
    domain_mobile:   "Optimisation Mobile",
    domain_vr:       "Réalité Virtuelle",
    domain_proc:     "Génération Procédurale",
    domain_net:      "Multijoueur / Réseau",
    domain_ui:       "UI/UX",
    domain_physic:   "Physique & Simulations",
    domain_debug:    "Debugging & Profiling",

    exp_title:       "Expériences",
    exp1_role:       "Développeur / Prototypage · Jeu Mobile 3D en ligne",
    exp1_company:    "Freelance · Collaboration internationale",
    exp1_desc:       "Contrat avec un indépendant américain pour la création d'un jeu vidéo mobile 3D en ligne de style party game. Seul développeur principal, prise en charge de l'ensemble de la stack Unity : architecture réseau server-authoritative, gameplay, prototypage et base technique.",
    exp1_highlight:  "Développement solo · Architecture réseau · Style Mario Party · Mobile 3D en ligne",
    exp2_role:       "Développeur Unity 3D / Tech Artist · Heroes of Mavia",
    exp2_desc:       "Développement de fonctionnalités gameplay et d'effets visuels (VFX), intégration graphique, et création d'outils sur mesure pour les workflows artistes et développeurs. Optimisation de la production au sein d'une équipe internationale.",
    exp2_highlight:  "Gameplay · VFX · Intégration graphique · Outils custom · Équipe internationale",
    exp3_role:       "Formateur, initiation au développement de jeux",
    exp3_desc:       "Initiation des jeunes aux fondamentaux de la création de jeux vidéo, de la logique et des logiciels de développement (Construct, Godot, Minecraft). Intervention chez Sercel pour une semaine d'innovation Unity.",
    exp4_role:       "Développeur Unity 3D · Lead développeur · Enigmagic",
    exp4_desc:       "Projet en collaboration entre E-Artsup et Cyberith, 9 mois à temps plein. Supervision d'une équipe de 9 développeurs et artistes. Chef de projet et lead développeur, avec un focus sur les sorts et les interactions du joueur. Compatible avec le walker VR Virtualizer 2 de Cyberith.",
    exp4_highlight:  "Chef de projet · Lead Dev · Virtualizer 2 · 9 personnes · Sorts & interactions VR",
    exp5_role:       "Level design & modding · Meccha Chameleon",
    exp5_company:    "Projet personnel · Steam Workshop",
    exp5_desc:       "Conception et publication de maps pour Meccha Chameleon sous Unreal Engine : recréations de zones emblématiques de Zelda (Clock Town, Kakariko Village, Kokiri Forest) adaptées en terrains de jeu pour un hide & seek multijoueur. Systèmes modulaires d'activation de zones, musique paramétrable et sauvegarde des réglages, optimisation et correction des collisions au fil des retours de la communauté.",
    exp5_highlight:  "1,3 M+ d'abonnements cumulés · 2 400+ évaluations · 4 maps publiées · Retours communauté",
    exp5_link:       "→ Voir les mods",
    exp7_role:       "Développeur créatif · WebGL2 / GLSL",
    exp7_company:    "Freelance · Client du secteur musical",
    exp7_desc:       "Page web générative qui calcule des visuels volumétriques procéduraux, pilotés par une image ou par le son, avec export image et vidéo en boucle. Une seconde mission a porté sur l'optimisation GPU du rendu 4K et l'export du shader vers Resolume et Synesthesia.",
    exp7_highlight:  "Shaders procéduraux · Rendu 4K 4 à 16 fois plus rapide selon la scène · 2 missions",
    exp8_role:       "Packs Godot 4 · Dimension Almios",
    exp8_company:    "Projet personnel · itch.io",
    exp8_desc:       "Conception et publication de shaders, d'effets visuels 2D et d'outils pour Godot 4, gratuits et payants, accompagnés d'une documentation et de guides techniques en anglais.",
    exp8_link:       "→ Voir les packs",
    exp8_guides:     "→ Lire les guides",
    godot_title:     "Packs Godot 4",
    godot_short:     "Shaders, VFX 2D et outils publiés sur itch.io",
    exp_see_project: "→ Voir le projet",
    edu_degree:      "Bachelor Game & Creative Coding",
    edu_desc:        "Spécialisation en développement de jeux vidéo avec Unity et C#. Game design, level design, UI/UX. Projets en équipe, dont 2 en tant que chef de projet.",

    portfolio_title: "Portfolio",
    portfolio_sub:   "Sélection de projets professionnels et personnels",
    portfolio_more:  "Voir tous les projets →",
    card_details:    "Voir les détails",
    card_pro:        "Professionnel",
    card_student:    "Étudiant",
    card_personal:   "Personnel",
    card_jam:        "Game Jam",
    card_freelance:  "Freelance",

    mobile3d_short:  "Jeu mobile 3D en ligne · Style party game · Freelance",
    mavia_short:     "Jeu mobile AAA de stratégie · Skrice Studio",
    enigmagic_short: "Escape game VR · E-Artsup × Cyberith",
    kbot_short:      "Puzzle-platformer 3D · E-Artsup",
    planet_title:    "Planète Procédurale",
    planet_short:    "Génération procédurale de planète avec LOD sphérique",
    voxel_title:     "Génération Procédurale Voxel",
    voxel_short:     "Clone Minecraft · Apprentissage Marching Cubes",
    city_short:      "Mecha · Unreal Engine Chaos System",
    sentry_short:    "Tower defense · Global Game Jam 2020",
    memories_short:  "Labyrinthe roguelike · Global Game Jam 2021",
    galactic_short:  "Jeu 2D gravité planétaire · Workshop 3 jours",
    komrog_short:    "Roguelike 2D · Première année E-Artsup",
    tron_short:      "Versus 3D · 2 à 4 joueurs · Moto + traînée",
    meccha_short:    "Maps Zelda sur Steam Workshop · Unreal Engine",

    mod_eyebrow:     "Modding · Unreal Engine",
    mod_title:       "Mes mods Meccha Chameleon",
    mod_sub:         "Recréations de zones cultes de Zelda en maps jouables, publiées sur le Steam Workshop, plus de 1,3 million d'abonnements cumulés.",
    mod_stat_subs:   "abonnements cumulés",
    mod_stat_ratings:"évaluations Steam",
    mod_stat_score:  "note sur chaque map",
    mod_stat_maps:   "maps publiées",
    mod_card_btn:    "Voir sur le Workshop",
    mod_updated:     "Compteurs synchronisés avec le Steam Workshop",
    mod_updated_now: "à l'instant",
    mod_cta:         "Voir tous mes mods sur le Workshop →",
    mod_note:        "Le total cumulé inclut une première version de Kokiri Forest (270 K+ abonnés), depuis remplacée par la version mise à jour.",

    vfx_title:  "VFX",
    vfx_sub:    "Quelques aperçus de VFX réalisés sur mes projets",

    contact_title:    "Contact",
    contact_sub:      "Disponible pour des opportunités en développement gameplay",
    contact_email:    "Email",
    contact_phone:    "Téléphone",
    contact_cv:       "Télécharger le CV",
    contact_available:"Disponible",
    contact_location: "Basé à Boussay, Loire-Atlantique (44) · Télétravail",
    contact_cta:      "M'écrire un email",
    footer_made:      "Fait avec passion",

    pf_title:          "Portfolio",
    pf_sub:            "Tous mes projets : jeux, prototypes, expériences techniques",
    pf_filter_all:     "Tout",
    pf_filter_pro:     "Professionnel",
    pf_filter_unity:   "Unity",
    pf_filter_unreal:  "Unreal",
    pf_filter_vr:      "VR",
    pf_filter_proc:    "Procédural",
    pf_filter_jam:     "Game Jam",
    pf_filter_modding: "Modding",
    pf_filter_vfx:     "VFX",
    pf_filter_ld:      "Level Design",
    pf_ld_title:       "Level Design",
    pf_ld_sub:         "Voici quelques level design de ma création sur différents projets auxquels j'ai participé ou simplement des créations que j'ai réalisées pour m'amuser.",
    pf_ld_kbot:        "Level Design · K-Bot",
    pf_ld_kbot_desc:   "Plans des niveaux du jeu K-Bot avant construction 3D.",
    pf_ld_proc:        "Level Design · Génération Procédurale",
    pf_ld_proc_desc:   "Captures du projet de génération procédurale en voxel.",
    pf_ld_planet:      "Level Design · Planète Procédurale",
    pf_ld_planet_desc: "Captures de la planète procédurale et du système de LOD.",
    pf_ld_zelda:       "Level Design · Donjon Zelda Wind Waker",
    pf_ld_zelda_desc:  "Conception d'un donjon théorique de Zelda Wind Waker (3ème donjon), plans et réalisation 3D.",
    back_home:         "← Retour à l'accueil",

    skip_link:         "Aller au contenu",
    timeline_present:  "Présent",
    tag_teaching:      "Pédagogie",
    tag_maze:          "Labyrinthe",
    tag_gravity:       "Gravité",
    tag_multiplayer:   "Multijoueur",
    tag_procedural:    "Procédural",

    vfx_fire:          "Feu",
    vfx_ice:           "Glace",
    vfx_wall:          "Mur",
    vfx_pillar:        "Pilier",
    vfx_electricity:   "Électricité",
    vfx_explosion:     "Explosion",
    vfx_heal:          "Soin",
    vfx_shader:        "Shader",
    vfx_magic:         "Magie",
    vfx_firefly:       "Luciole",

    tooltip_unity:     "6+ ans · Moteur principal · Gameplay, VFX, tools, mobile, VR, multijoueur",
    tooltip_ue:        "Level design & modding · Maps Meccha Chameleon (1,3 M+ d'abonnements) · City Destroyer (Chaos System)",
    tooltip_godot:     "Développement gameplay · 30+ packs et outils publiés sur itch.io · Enseignement chez Studio XP (GDScript)",
    tooltip_construct: "Utilisé en enseignement · Studio XP",
    tooltip_csharp:    "Expert · Langage principal sur tous mes projets Unity",
    tooltip_python:    "Intermédiaire · Outils, pipelines IA, bots Discord",
    tooltip_lua:       "Modding Minecraft · NeoForge / KubeJS",
    tooltip_gdscript:  "GDScript · Packs publiés sur itch.io · Projets personnels · Enseignement chez Studio XP",
    tooltip_hlsl:      "Custom shaders, VFX, renderer features sous URP · GLSL sous WebGL2",
  },

  en: {
    nav_about:       "About",
    nav_skills:      "Skills",
    nav_exp:         "Experience",
    nav_portfolio:   "Portfolio",
    nav_contact:     "Contact",

    hero_eyebrow:    "Game Developer",
    hero_subtitle:   "Unity / Godot / C# Gameplay Developer",
    hero_desc:       "6+ years experience · Mobile · VR · Multiplayer · Shaders · Modding · Tools",
    hero_cta_portfolio: "View Portfolio",
    hero_cta_cv:     "Download CV",
    hero_cta_contact:"Contact",

    about_title:     "About",
    about_p1:        "I've been a Unity / C# developer for over 6 years, working across all kinds of video games, from AAA mobile to VR, multiplayer and technical prototypes. Every project has taught me something different and pushed me to explore new techniques, and that's exactly what keeps me going.",
    about_p2:        "I'm versatile: gameplay, graphical integration, tool development, mobile optimization, real-time shaders... I enjoy solving concrete problems and building solid systems. I have also led a team of 9 as project manager, and I teach programming and game design to young people at Studio XP. That experience has taught me to explain technical concepts clearly and to pick the simplest solution that meets the need.",
    about_p3:        "Into video games, electronic music, anime, modding and streaming. There's always a personal project running in the background.",
    about_stat1_title: "6+ years",
    about_stat1_desc:  "Unity experience",
    about_stat2_title: "International",
    about_stat2_desc:  "FR & EN teams",
    about_stat3_title: "AAA Mobile",
    about_stat3_desc:  "Heroes of Mavia",
    about_stat4_title: "VR",
    about_stat4_desc:  "Enigmagic × Cyberith",

    skills_title:    "Skills",
    skills_engines:  "Engines",
    skills_languages:"Languages",
    skills_domains:  "Domains",
    skills_tools:    "Tools",

    domain_gameplay: "Gameplay Programming",
    domain_vfx:      "VFX & Shaders",
    domain_tools:    "Tool Development",
    domain_mobile:   "Mobile Optimization",
    domain_vr:       "Virtual Reality",
    domain_proc:     "Procedural Generation",
    domain_net:      "Multiplayer / Networking",
    domain_ui:       "UI/UX",
    domain_physic:   "Physics & Simulations",
    domain_debug:    "Debugging & Profiling",

    exp_title:       "Experience",
    exp1_role:       "Developer / Prototyping · 3D Online Mobile Game",
    exp1_company:    "Freelance · International collaboration",
    exp1_desc:       "Contract with an American independent developer to create a 3D online mobile party game. Sole lead developer, responsible for the entire Unity stack: server-authoritative network architecture, gameplay, prototyping, and technical foundation.",
    exp1_highlight:  "Solo development · Network architecture · Mario Party style · 3D online mobile",
    exp2_role:       "Unity 3D Developer / Tech Artist · Heroes of Mavia",
    exp2_desc:       "Gameplay feature and visual effects (VFX) development, graphical integration, and custom tool creation for artist and developer workflows. Optimized production within an international team.",
    exp2_highlight:  "Gameplay · VFX · Graphical integration · Custom tools · International team",
    exp3_role:       "Instructor, game development fundamentals",
    exp3_desc:       "Teaching young people the fundamentals of game creation, logic, and development tools (Construct, Godot, Minecraft). Ran a Unity innovation week at Sercel.",
    exp4_role:       "Unity 3D Developer · Lead Developer · Enigmagic",
    exp4_desc:       "Collaborative project between E-Artsup and Cyberith, 9 months full-time. Supervised a team of 9 developers and artists. Project manager and lead developer, focused on spells and player interactions. Compatible with the Virtualizer 2 VR walker by Cyberith.",
    exp4_highlight:  "Project Manager · Lead Dev · Virtualizer 2 · 9 people · VR spells & interactions",
    exp5_role:       "Level design & modding · Meccha Chameleon",
    exp5_company:    "Personal project · Steam Workshop",
    exp5_desc:       "Designing and publishing maps for Meccha Chameleon in Unreal Engine: recreations of iconic Zelda areas (Clock Town, Kakariko Village, Kokiri Forest) adapted into playgrounds for multiplayer hide & seek. Modular area toggling systems, configurable music with saved settings, optimization and collision fixes driven by community feedback.",
    exp5_highlight:  "1.3M+ cumulative subscribers · 2,400+ ratings · 4 published maps · Community feedback",
    exp5_link:       "→ See the mods",
    exp7_role:       "Creative Developer · WebGL2 / GLSL",
    exp7_company:    "Freelance · Client in the music industry",
    exp7_desc:       "Generative web page that computes procedural volumetric visuals driven by an image or by sound, with still image and looping video export. A second mission covered GPU optimization of the 4K rendering and shader export to Resolume and Synesthesia.",
    exp7_highlight:  "Procedural shaders · 4K rendering 4 to 16 times faster depending on the scene · 2 missions",
    exp8_role:       "Godot 4 packs · Dimension Almios",
    exp8_company:    "Personal project · itch.io",
    exp8_desc:       "Design and release of shaders, 2D visual effects and tools for Godot 4, free and paid, with documentation and technical guides in English.",
    exp8_link:       "→ See the packs",
    exp8_guides:     "→ Read the guides",
    godot_title:     "Godot 4 packs",
    godot_short:     "Shaders, 2D VFX and tools published on itch.io",
    exp_see_project: "→ See project",
    edu_degree:      "Bachelor in Game & Creative Coding",
    edu_desc:        "Specialization in game development with Unity and C#. Game design, level design, UI/UX. Team projects, 2 as project manager.",

    portfolio_title: "Portfolio",
    portfolio_sub:   "Selection of professional and personal projects",
    portfolio_more:  "View all projects →",
    card_details:    "See details",
    card_pro:        "Professional",
    card_student:    "Student",
    card_personal:   "Personal",
    card_jam:        "Game Jam",
    card_freelance:  "Freelance",

    mobile3d_short:  "3D online mobile game · Party game style · Freelance",
    mavia_short:     "AAA mobile strategy game · Skrice Studio",
    enigmagic_short: "VR escape game · E-Artsup × Cyberith",
    kbot_short:      "3D puzzle-platformer · E-Artsup",
    planet_title:    "Procedural Planet",
    planet_short:    "Procedural planet generation with spherical LOD",
    voxel_title:     "Procedural Voxel Generation",
    voxel_short:     "Minecraft-like · Learning Marching Cubes",
    city_short:      "Mecha · Unreal Engine Chaos System",
    sentry_short:    "Tower defense · Global Game Jam 2020",
    memories_short:  "Roguelike maze · Global Game Jam 2021",
    galactic_short:  "2D planetary gravity game · 3-day workshop",
    komrog_short:    "2D roguelike · First year at E-Artsup",
    tron_short:      "3D versus · 2 to 4 players · Motorcycle + trail",
    meccha_short:    "Zelda maps on Steam Workshop · Unreal Engine",

    mod_eyebrow:     "Modding · Unreal Engine",
    mod_title:       "My Meccha Chameleon mods",
    mod_sub:         "Recreations of iconic Zelda areas as playable maps, published on the Steam Workshop, over 1.3 million cumulative subscriptions.",
    mod_stat_subs:   "cumulative subscribers",
    mod_stat_ratings:"Steam ratings",
    mod_stat_score:  "rating on every map",
    mod_stat_maps:   "published maps",
    mod_card_btn:    "View on the Workshop",
    mod_updated:     "Counters synced with the Steam Workshop",
    mod_updated_now: "just now",
    mod_cta:         "See all my mods on the Workshop →",
    mod_note:        "The cumulative total includes an earlier version of Kokiri Forest (270K+ subscribers), since replaced by the updated release.",

    vfx_title:  "VFX",
    vfx_sub:    "A few VFX previews created across my projects",

    contact_title:    "Contact",
    contact_sub:      "Available for gameplay development opportunities",
    contact_email:    "Email",
    contact_phone:    "Phone",
    contact_cv:       "Download CV",
    contact_available:"Available",
    contact_location: "Based in Boussay, Loire-Atlantique (44), France · Remote",
    contact_cta:      "Send an email",
    footer_made:      "Made with passion",

    pf_title:          "Portfolio",
    pf_sub:            "All projects: games, prototypes, technical experiments",
    pf_filter_all:     "All",
    pf_filter_pro:     "Professional",
    pf_filter_unity:   "Unity",
    pf_filter_unreal:  "Unreal",
    pf_filter_vr:      "VR",
    pf_filter_proc:    "Procedural",
    pf_filter_jam:     "Game Jam",
    pf_filter_modding: "Modding",
    pf_filter_vfx:     "VFX",
    pf_filter_ld:      "Level Design",
    pf_ld_title:       "Level Design",
    pf_ld_sub:         "Here are some level designs of mine, from projects I worked on or simply things I built for fun.",
    pf_ld_kbot:        "Level Design · K-Bot",
    pf_ld_kbot_desc:   "K-Bot level plans before 3D construction.",
    pf_ld_proc:        "Level Design · Procedural Generation",
    pf_ld_proc_desc:   "Screenshots from the voxel procedural generation project.",
    pf_ld_planet:      "Level Design · Procedural Planet",
    pf_ld_planet_desc: "Screenshots of the procedural planet and LOD system.",
    pf_ld_zelda:       "Level Design · Zelda Wind Waker Dungeon",
    pf_ld_zelda_desc:  "Theoretical Zelda Wind Waker dungeon (3rd dungeon) with floor plans and 3D realization.",
    back_home:         "← Back to home",

    skip_link:         "Skip to content",
    timeline_present:  "Present",
    tag_teaching:      "Teaching",
    tag_maze:          "Maze",
    tag_gravity:       "Gravity",
    tag_multiplayer:   "Multiplayer",
    tag_procedural:    "Procedural",

    vfx_fire:          "Fire",
    vfx_ice:           "Ice",
    vfx_wall:          "Wall",
    vfx_pillar:        "Pillar",
    vfx_electricity:   "Electricity",
    vfx_explosion:     "Explosion",
    vfx_heal:          "Heal",
    vfx_shader:        "Shader",
    vfx_magic:         "Magic",
    vfx_firefly:       "Firefly",

    tooltip_unity:     "6+ years · Main engine · Gameplay, VFX, tools, mobile, VR, multiplayer",
    tooltip_ue:        "Level design & modding · Meccha Chameleon maps (1.3M+ subscribers) · City Destroyer (Chaos System)",
    tooltip_godot:     "Gameplay development · 30+ packs and tools published on itch.io · Teaching at Studio XP (GDScript)",
    tooltip_construct: "Used for teaching · Studio XP",
    tooltip_csharp:    "Expert · Primary language across all my Unity projects",
    tooltip_python:    "Intermediate · Tools, AI pipelines, Discord bots",
    tooltip_lua:       "Minecraft modding · NeoForge / KubeJS",
    tooltip_gdscript:  "GDScript · Packs published on itch.io · Personal projects · Teaching at Studio XP",
    tooltip_hlsl:      "Custom shaders, VFX, renderer features under URP · GLSL with WebGL2",
  }
};

/* ── PROJECT DATA ──────────────────────────────────────── */
const projects = {
  mobile3d: {
    title: { fr: "Jeu Mobile 3D en ligne", en: "3D Online Mobile Game" },
    year: "2025 - 2026",
    type: { fr: "Professionnel", en: "Professional" },
    tags: ["Unity", "Mobile", "3D", { fr: "Multijoueur", en: "Multiplayer" }, "PurrNet", "Party Game"],
    categories: ["pro", "unity"],
    desc: {
      fr: "Contrat avec un indépendant américain pour la création d'un jeu vidéo mobile 3D en ligne de style party game. En tant que développeur principal, j'ai pris en charge l'ensemble de la stack Unity : architecture réseau server-authoritative, mécaniques de gameplay, prototypage et base technique.",
      en: "Contract with an American independent developer to create a 3D online mobile party game. As the sole lead developer, I handled the entire Unity stack: server-authoritative network architecture, gameplay mechanics, prototyping, and technical foundation."
    },
    bullets: {
      fr: ["Développeur principal sur l'ensemble du projet", "Architecture réseau server-authoritative (PurrNet)", "Gameplay mobile 3D en ligne · style party game", "Prototypage et mise en place de la base technique", "Collaboration internationale"],
      en: ["Sole lead developer across the entire project", "Server-authoritative network architecture (PurrNet)", "3D online mobile gameplay · party game style", "Prototyping and technical foundation", "International collaboration"]
    },
    images: ["/assets/ProjetMobile3D/ProjetMobile3DEnLigne.webp"],
    links: []
  },
  meccha: {
    title: { fr: "Mods Meccha Chameleon", en: "Meccha Chameleon Mods" },
    year: "2026",
    type: { fr: "Personnel", en: "Personal" },
    tags: ["Unreal Engine", "Level Design", "Modding", "Steam Workshop", "Zelda", "Solo"],
    categories: ["unreal", "modding"],
    desc: {
      fr: "Recréations de zones emblématiques de Zelda en maps jouables pour Meccha Chameleon, un hide & seek multijoueur sous Unreal Engine. Clock Town (Majora's Mask), Kakariko Village et Kokiri Forest (Ocarina of Time) ont été adaptées en terrains de jeu : le level design d'origine devient un espace pensé pour la cachette et la poursuite. Publiées sur le Steam Workshop, ces maps totalisent plus de 1,3 million d'abonnements cumulés et plus de 2 400 évaluations.",
      en: "Recreations of iconic Zelda areas as playable maps for Meccha Chameleon, a multiplayer hide & seek game built in Unreal Engine. Clock Town (Majora's Mask), Kakariko Village and Kokiri Forest (Ocarina of Time) were adapted into playgrounds: the original level design becomes a space built for hiding and chasing. Published on the Steam Workshop, these maps total over 1.3 million cumulative subscribers and 2,400+ ratings."
    },
    bullets: {
      fr: [
        "1,3 M+ d'abonnements cumulés · 2 400+ évaluations Steam",
        "4 maps publiées, notées 4 à 5 étoiles sur 5",
        "Adaptation du level design original en terrain de hide & seek",
        "Système modulaire d'activation / désactivation de zones",
        "Musique paramétrable en jeu avec sauvegarde des réglages",
        "Optimisation et correction des collisions suite aux retours communauté"
      ],
      en: [
        "1.3M+ cumulative subscribers · 2,400+ Steam ratings",
        "4 published maps, rated 4 to 5 stars out of 5",
        "Original level design adapted into a hide & seek playground",
        "Modular system to toggle areas on and off",
        "In-game configurable music with saved settings",
        "Optimization and collision fixes driven by community feedback"
      ]
    },
    images: [
      "/assets/MecchaChameleon/MecchaChameleonMain.webp",
      "/assets/MecchaChameleon/clocktown.webp",
      "/assets/MecchaChameleon/kakariko.webp",
      "/assets/MecchaChameleon/kokiri-forest.webp",
      "/assets/MecchaChameleon/gameplay1.webp",
      "/assets/MecchaChameleon/gameplay2.webp",
      "/assets/MecchaChameleon/gameplay3.webp"
    ],
    links: [
      { label: "Clock Town",       url: "https://steamcommunity.com/sharedfiles/filedetails/?id=3759263940" },
      { label: "Kakariko Village", url: "https://steamcommunity.com/sharedfiles/filedetails/?id=3750985352" },
      { label: "Kokiri Forest",    url: "https://steamcommunity.com/sharedfiles/filedetails/?id=3764609424" },
      { label: "Workshop",         url: "https://steamcommunity.com/id/Milomane/myworkshopfiles/?appid=4704690" }
    ]
  },
  godotpacks: {
    title: { fr: "Packs Godot 4", en: "Godot 4 packs" },
    year: "2026",
    type: { fr: "Personnel", en: "Personal" },
    tags: ["Godot 4", "GDScript", "Shaders", "VFX", { fr: "Outils", en: "Tools" }, "itch.io"],
    categories: ["godot"],
    desc: {
      fr: "Shaders, effets visuels 2D et outils pour Godot 4, publiés sous mon nom commercial Dimension Almios. Plus de 30 packs et outils, gratuits et payants, accompagnés d'une documentation et de guides techniques en anglais.",
      en: "Shaders, 2D visual effects and tools for Godot 4, published under my trade name Dimension Almios. More than 30 packs and tools, free and paid, with documentation and technical guides in English."
    },
    bullets: {
      fr: ["Shaders : eau et liquides, aura, écrans rétro, transitions", "Game feel : hitstop, screen shake, effets d'impact", "Effets procéduraux : éclairs, cercles magiques, cordes et tissus", "Documentation et guides avec scripts prêts à coller"],
      en: ["Shaders: water and liquids, aura, retro screens, transitions", "Game feel: hitstop, screen shake, impact effects", "Procedural effects: lightning, magic circles, ropes and cloth", "Documentation and guides with ready-to-paste scripts"]
    },
    images: ["/assets/GodotPacks/almios-collection.webp"],
    links: [
      { label: "itch.io", url: "https://dimensionalmios.itch.io" },
      { label: { fr: "Guides (en anglais)", en: "Guides" }, url: "https://dimensionalmios.com/guides/" }
    ]
  },
  mavia: {
    title: "Heroes of Mavia",
    year: "2022 - 2024",
    type: { fr: "Professionnel", en: "Professional" },
    tags: ["Unity", "Mobile", "3D", "AAA", "Gameplay", "VFX", "Tools", "C#", "International"],
    categories: ["pro", "unity"],
    desc: {
      fr: "Jeu mobile AAA de stratégie en temps réel. Développement de fonctionnalités gameplay et d'effets visuels (VFX), intégration graphique, et création d'outils sur mesure pour les workflows artistes et développeurs. Optimisation de la production au sein d'une équipe internationale.",
      en: "AAA real-time strategy mobile game. Gameplay feature and visual effects (VFX) development, graphical integration, and custom tool creation for artist and developer workflows. Optimized production within an international team."
    },
    bullets: {
      fr: ["Développement de fonctionnalités de gameplay", "Création d'effets visuels (VFX)", "Intégration graphique", "Outils de développement sur mesure", "Optimisation des processus de production", "Collaboration avec une équipe internationale"],
      en: ["Gameplay feature development", "Visual effects (VFX) creation", "Graphical integration", "Custom development tools", "Production process optimization", "Collaboration with an international team"]
    },
    images: [
      "/assets/Heroes of Mavia/HeroesOfMaviaMain.webp",
      "/assets/Heroes of Mavia/HeroesOfMavia1.webp",
      "/assets/Heroes of Mavia/HeroesOfMavia2.webp",
      "/assets/Heroes of Mavia/HeroesOfMavia3.webp"
    ],
    links: [
      { label: "Trailer", url: "https://www.youtube.com/watch?v=bYmpEeRG-_o" },
      { label: "heroesofmavia.com", url: "https://heroesofmavia.com" }
    ]
  },
  enigmagic: {
    title: "Enigmagic",
    year: "2021 - 2022",
    type: { fr: "Professionnel", en: "Professional" },
    tags: ["Unity", "VR", "3D", "C#", "Lead Dev", "Cyberith"],
    categories: ["pro", "unity", "vr"],
    desc: {
      fr: "Enigmagic est un escape game magique en VR que j'ai produit avec la collaboration de 9 collègues pour notre fin de cursus à E-Artsup. J'ai travaillé principalement en tant que chef de projet, lead développeur et développeur. J'ai également aidé l'équipe graphique pour les VFX ainsi que l'intégration. Le gros de ma production est centré sur les sorts et les interactions du joueur. La grosse particularité de ce projet est que nous devions le développer pour être compatible avec un walker VR, le Virtualizer 2 de Cyberith.",
      en: "Enigmagic is a magical VR escape game I produced with 9 colleagues for our final project at E-Artsup. I worked mainly as project manager, lead developer, and developer. I also helped the graphics team with VFX and integration. The bulk of my contribution is centered on spells and player interactions. The key feature of this project is that it had to be developed to be compatible with a VR walker, the Virtualizer 2 by Cyberith."
    },
    bullets: {
      fr: ["Chef de projet & Lead Développeur", "Sorts et interactions du joueur", "VFX et intégration graphique", "Compatibilité Virtualizer 2 de Cyberith", "Coordination d'une équipe de 9 personnes"],
      en: ["Project Manager & Lead Developer", "Spells and player interactions", "VFX and graphical integration", "Virtualizer 2 by Cyberith compatibility", "Coordinating a 9-person team"]
    },
    images: [
      "/assets/Enigmagic/EnigmagicMain.webp",
      "/assets/Enigmagic/Enigmagic1.webp",
      "/assets/Enigmagic/Enigmagic2.webp",
      "/assets/Enigmagic/Enigmagic3.webp",
      "/assets/Enigmagic/Enigmagic4.webp",
      "/assets/Enigmagic/Enigmagic5.webp",
      "/assets/Enigmagic/testeurVirtualizer2.webp",
      "/assets/Enigmagic/Virtualizer-ELITE-2-and-Virtualizer-RD-Kit-VR-Treadmill-comparison.webp"
    ],
    links: [
      { label: "Trailer", url: "https://www.youtube.com/watch?v=GU7NYKMZnUE" }
    ]
  },
  kbot: {
    title: "K-Bot",
    year: "2021",
    type: { fr: "Étudiant", en: "Student" },
    tags: ["Unity", "C#", "Puzzle-Platformer", "3D", "Gameplay"],
    categories: ["unity"],
    desc: {
      fr: "K-Bot est un puzzle-platformer en 3D dont le but est de détruire son personnage pour progresser. Il a été produit en fin de 2ème année à E-artsup, j'ai principalement participé à la création des contrôles et mouvements du personnage, ainsi que la plupart de ses capacités de destruction. J'ai également participé à la création du niveau principal du jeu, l'usine.",
      en: "K-Bot is a 3D puzzle-platformer where the goal is to destroy your character to progress. It was produced at the end of 2nd year at E-Artsup. I mainly contributed to creating the character's controls and movements, as well as most of its destruction abilities. I also participated in creating the main level of the game, the factory."
    },
    images: [
      "/assets/K-Bot/K-BotMain.webp",
      "/assets/K-Bot/K-Bot1.webp",
      "/assets/K-Bot/K-Bot2.webp",
      "/assets/K-Bot/K-Bot3.webp",
      "/assets/K-Bot/K-Bot4.webp",
      "/assets/K-Bot/K-Bot5.webp",
      "/assets/K-Bot/K-Bot6.webp",
      "/assets/K-Bot/K-Bot7.webp",
      "/assets/K-Bot/K-Bot8.webp",
      "/assets/K-Bot/K-Bot9.webp",
      "/assets/K-Bot/K-Bot10.webp",
      "/assets/K-Bot/K-Bot11.webp"
    ],
    links: [
      { label: "Trailer", url: "https://www.youtube.com/watch?v=Hg_KA5CRfTE" },
      { label: "itch.io", url: "https://rwaguen.itch.io/k-bot" }
    ]
  },
  planet: {
    title: { fr: "Planète Procédurale", en: "Procedural Planet" },
    year: "2021",
    type: { fr: "Personnel", en: "Personal" },
    tags: ["Unity", "C#", "3D", { fr: "Procédural",  en: "Procedural" }, "LOD", "Solo"],
    categories: ["unity", "proc"],
    desc: {
      fr: "J'ai réalisé ce projet seul en me mettant au défi de générer une planète procéduralement et que l'on puisse descendre à sa surface tout en gardant une qualité correcte autour de la caméra. Pour ce faire, j'ai donc créé un système de LOD qui fonctionne pour un espace comme une planète.",
      en: "I created this project solo, challenging myself to procedurally generate a planet that you can descend to the surface of while maintaining correct quality around the camera. To do this, I created an LOD system that works for spherical space like a planet."
    },
    images: [
      "/assets/GenerationPlanetProc/Planet3.webp",
      "/assets/GenerationPlanetProc/planete-proc.webp",
      "/assets/GenerationPlanetProc/Planet1.webp",
      "/assets/GenerationPlanetProc/Planet2.webp",
      "/assets/GenerationPlanetProc/Planet4.webp",
      "/assets/GenerationPlanetProc/Planet5.webp",
      "/assets/GenerationPlanetProc/Planet6.webp"
    ],
    links: []
  },
  voxel: {
    title: { fr: "Génération Procédurale Voxel", en: "Procedural Voxel Generation" },
    year: "2020",
    type: { fr: "Personnel", en: "Personal" },
    tags: ["Unity", "C#", "3D", "Voxel", { fr: "Procédural",  en: "Procedural" }, "Marching Cubes", "Solo"],
    categories: ["unity", "proc"],
    desc: {
      fr: "Ce projet qui ressemble au clone de Minecraft est un projet que j'ai réalisé dans le but d'apprendre le fonctionnement de la génération procédurale en voxel.",
      en: "This project, which resembles a Minecraft clone, is a project I made to learn how voxel procedural generation works."
    },
    images: [
      "/assets/GenerationProcVoxel/generation-proc.webp",
      "/assets/GenerationProcVoxel/procedural1.webp",
      "/assets/GenerationProcVoxel/procedural2.webp",
      "/assets/GenerationProcVoxel/procedural3.webp",
      "/assets/GenerationProcVoxel/procedural4.webp",
      "/assets/GenerationProcVoxel/procedural5.webp"
    ],
    links: []
  },
  city: {
    title: "City Destroyer",
    year: "2022",
    type: { fr: "Étudiant", en: "Student" },
    tags: ["Unreal Engine", "Chaos", "3D", "Destruction", "Solo"],
    categories: ["unreal"],
    desc: {
      fr: "Un projet de mecha qui détruit \"Une ville\" pour s'améliorer et en détruire encore plus ! C'est un projet que j'ai réalisé seul, le but était de réussir à utiliser le système de Chaos d'Unreal Engine.",
      en: "A mecha project that destroys \"A city\" to improve itself and destroy even more! This is a project I made solo, with the goal of successfully using Unreal Engine's Chaos destruction system."
    },
    images: [
      "/assets/City Destroyer/city-destroyer.webp",
      "/assets/City Destroyer/CityDestroyer1.webp",
      "/assets/City Destroyer/CityDestroyer2.webp",
      "/assets/City Destroyer/CityDestroyer3.webp"
    ],
    links: [
      {
        label: { fr: "Télécharger (Windows, 500 Mo)", en: "Download (Windows, 500 MB)" },
        url: "https://github.com/Milomane/DimensionAlmiosWebsite/releases/download/city-destroyer-v1.0/CityDestroyer-Windows.zip",
        primary: true
      }
    ]
  },
  sentry: {
    title: "Sentry Dawn",
    year: "GGJ 2020",
    type: { fr: "Game Jam", en: "Game Jam" },
    tags: ["Unity", "C#", "Tower Defense", "Game Jam"],
    categories: ["unity", "jam"],
    desc: {
      fr: "Sentry dawn est un jeu créé lors de la Global game jam 2020, c'est un tower defense où le joueur doit aller lui-même construire ses tours et récupérer l'argent qui apparait sur la carte.",
      en: "Sentry Dawn is a game created during Global Game Jam 2020. It's a tower defense where the player must go themselves to build their towers and collect the money that appears on the map."
    },
    images: [
      "/assets/Sentry Dawn/sentry-down.webp",
      "/assets/Sentry Dawn/image.webp",
      "/assets/Sentry Dawn/image (1).webp",
      "/assets/Sentry Dawn/image (2).webp",
      "/assets/Sentry Dawn/image (3).webp",
      "/assets/Sentry Dawn/image (4).webp"
    ],
    links: [
      { label: "Global Game Jam", url: "https://globalgamejam.org/2020/games/sentry-dawn-1" }
    ]
  },
  memories: {
    title: "Memories Uncovered",
    year: "GGJ 2021",
    type: { fr: "Game Jam", en: "Game Jam" },
    tags: ["Unity", "C#", { fr: "Labyrinthe",  en: "Maze" }, "Horror", "Jam"],
    categories: ["unity", "jam"],
    desc: {
      fr: "Memories Uncovered est un jeu créé lors de la Global Game jam 2021, elle met en scène un personnage qui cherche ses souvenirs dans un labyrinthe généré aléatoirement alors qu'il est poursuivi par des monstres.",
      en: "Memories Uncovered is a game created during Global Game Jam 2021. It features a character searching for their memories in a randomly generated maze while being chased by monsters."
    },
    images: [
      "/assets/MemoriesUncovered/memories-uncovered.webp",
      "/assets/MemoriesUncovered/MemoriesUncovered1.webp",
      "/assets/MemoriesUncovered/MemoriesUncovered2.webp",
      "/assets/MemoriesUncovered/MemoriesUncovered3.webp",
      "/assets/MemoriesUncovered/MemoriesUncovered4.webp",
      "/assets/MemoriesUncovered/MemoriesUncovered5.webp"
    ],
    links: [
      { label: "Global Game Jam", url: "https://globalgamejam.org/2021/games/lost-and-found-memories-uncovered-7" }
    ]
  },
  galactic: {
    title: "Galactic Jumping",
    year: "2020",
    type: { fr: "Étudiant", en: "Student" },
    tags: ["Unity", "C#", "2D", { fr: "Gravité",     en: "Gravity" }, "Workshop"],
    categories: ["unity"],
    desc: {
      fr: "Galactic Jumping est un jeu en 2D créé en 3 jours à l'occasion d'un workshop. On contrôle un petit astronaute qui doit s'aider de la gravité des planètes pour atteindre la fin des niveaux !",
      en: "Galactic Jumping is a 2D game created in 3 days during a workshop. You control a little astronaut who must use the gravity of planets to reach the end of the levels!"
    },
    images: ["/assets/GalacticJumping/galactic-jumping.webp"],
    links: [
      { label: "Télécharger", url: "https://drive.google.com/file/d/1eDsjPd-umTmEgpn4DTefKdhCMQiAIjsd/view" }
    ]
  },
  komrog: {
    title: "KOMROG",
    year: "2019 - 2020",
    type: { fr: "Étudiant", en: "Student" },
    tags: ["Unity", "C#", "Roguelike", "2D", "Dungeon"],
    categories: ["unity"],
    desc: {
      fr: "Komrog est un projet de rogue like en 2D réalisé en première année d'école dont le but est d'explorer un donjon tout en récupérant des améliorations pour son arme et son personnage jusqu'à atteindre la fin du jeu.",
      en: "Komrog is a 2D roguelike project made in the first year of school, where the goal is to explore a dungeon while collecting upgrades for your weapon and character until you reach the end of the game."
    },
    images: [
      "/assets/Komrog/komrog.webp",
      "/assets/Komrog/image.webp",
      "/assets/Komrog/image (1).webp",
      "/assets/Komrog/image (2).webp",
      "/assets/Komrog/image (3).webp",
      "/assets/Komrog/image (4).webp",
      "/assets/Komrog/image (5).webp"
    ],
    links: [
      { label: "Télécharger", url: "https://drive.google.com/file/d/1cLqAv5-75650Bm8FUApQVTyl9aU7JxfX/view" }
    ]
  },
  tron: {
    title: "Projet Tron",
    year: "2020 - 2021",
    type: { fr: "Étudiant", en: "Student" },
    tags: ["Unity", "C#", { fr: "Multijoueur", en: "Multiplayer" }, "3D", "Versus"],
    categories: ["unity"],
    desc: {
      fr: "Le projet Tron est un jeu réalisé en cours. C'est un jeu de versus en 3D de 2 à 4 joueurs ou l'on contrôle une moto et dans lequel on doit éliminer les autres joueurs en leur passant devant grace à une trainée. On est aussi aidé par des power-up qui se génèrent sur le terrain.",
      en: "The Tron project is a game made in class. It's a 3D versus game for 2 to 4 players where you control a motorcycle and must eliminate other players by crossing in front of them with your trail. You are also helped by power-ups that spawn on the map."
    },
    images: ["/assets/ProjetTron/projet-tron.webp"],
    links: []
  }
};

/* ── STATE ─────────────────────────────────────────────── */
let currentLang    = localStorage.getItem('lang')
                    || (navigator.language && navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en');
let currentTheme   = localStorage.getItem('theme') || 'dark';
let currentProject = null;
let currentImgIdx  = 0;
let steamData      = null;

/* ── INIT ──────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(currentTheme);
  applyLang(currentLang);
  initNav();
  initModal();
  initFilters();
  initScrollEffects();
  initSteamStats();
});

/* Re-sync theme/lang if page is restored from bfcache
   (DOMContentLoaded does NOT re-fire in that case)       */
window.addEventListener('pageshow', (e) => {
  if (e.persisted) {
    applyTheme(localStorage.getItem('theme') || 'dark');
    applyLang(localStorage.getItem('lang')
              || (navigator.language && navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en'));
  }
});

/* ── THEME ─────────────────────────────────────────────── */
function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  const btn = document.getElementById('theme-btn');
  if (btn) btn.textContent = theme === 'dark' ? '☀' : '🌙';
}
document.getElementById('theme-btn')?.addEventListener('click', () => {
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

/* ── LANGUAGE ──────────────────────────────────────────── */
function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang;
  const t = i18n[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });
  document.querySelectorAll('[data-i18n-tooltip]').forEach(el => {
    const key = el.dataset.i18nTooltip;
    if (t[key] !== undefined) el.dataset.tooltip = t[key];
  });
  const btn = document.getElementById('lang-btn');
  if (btn) btn.textContent = lang === 'fr' ? 'EN' : 'FR';
  document.querySelectorAll('[data-cv]').forEach(a => {
    a.href = `/assets/cv/CV-Florentin-Roberge-${lang.toUpperCase()}.pdf`;
  });
  /* Number formatting and the "updated X ago" stamp are locale-dependent,
     and the loop above just reset the stamp to its plain label. */
  renderSteamStats();
}
document.getElementById('lang-btn')?.addEventListener('click', () => {
  applyLang(currentLang === 'fr' ? 'en' : 'fr');
});

/* ── NAV ───────────────────────────────────────────────── */
function initNav() {
  const toggle = document.getElementById('nav-toggle');
  const links  = document.getElementById('nav-links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
    toggle.textContent = links.classList.contains('open') ? '✕' : '☰';
  });
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.textContent = '☰';
    });
  });
}

/* ── SCROLL ────────────────────────────────────────────── */
function initScrollEffects() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

/* ── MODAL ─────────────────────────────────────────────── */
function initModal() {
  const overlay  = document.getElementById('modal-overlay');
  const closeBtn = document.getElementById('modal-close');
  const prevBtn  = document.getElementById('gallery-prev');
  const nextBtn  = document.getElementById('gallery-next');
  if (!overlay) return;

  document.querySelectorAll('[data-project]').forEach(card => {
    card.addEventListener('click', () => openModal(card.dataset.project));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(card.dataset.project); }
    });
  });

  closeBtn?.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  prevBtn?.addEventListener('click', (e) => { e.stopPropagation(); changeImage(-1); });
  nextBtn?.addEventListener('click', (e) => { e.stopPropagation(); changeImage(+1); });

  document.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('hidden')) {
      if (e.key === 'Escape')     closeModal();
      if (e.key === 'ArrowLeft')  changeImage(-1);
      if (e.key === 'ArrowRight') changeImage(+1);
    }
  });
}

function openModal(id) {
  const p = projects[id];
  if (!p) return;
  currentProject = p;
  currentImgIdx  = 0;

  document.getElementById('modal-year').textContent  = p.year || '';
  document.getElementById('modal-type').textContent  = (p.type && p.type[currentLang]) || '';
  document.getElementById('modal-title').textContent = typeof p.title === 'object' ? p.title[currentLang] : p.title;

  const tagsEl = document.getElementById('modal-tags');
  tagsEl.innerHTML = '';
  (p.tags || []).forEach(tag => {
    const s = document.createElement('span');
    s.className = 'tag';
    /* Most tags are language-neutral technical labels; the few that are
       actual words carry a { fr, en } pair instead. */
    s.textContent = (tag && typeof tag === 'object') ? tag[currentLang] : tag;
    tagsEl.appendChild(s);
  });

  document.getElementById('modal-desc').textContent = (p.desc && p.desc[currentLang]) || '';

  const bulletsEl = document.getElementById('modal-bullets');
  bulletsEl.innerHTML = '';
  const bullets = p.bullets && p.bullets[currentLang];
  if (bullets && bullets.length) {
    bullets.forEach(b => {
      const li = document.createElement('li');
      li.textContent = b;
      bulletsEl.appendChild(li);
    });
  }

  const linksEl = document.getElementById('modal-links');
  linksEl.innerHTML = '';
  (p.links || []).forEach(link => {
    const a = document.createElement('a');
    a.href = link.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    /* Same convention as the tags above: a { fr, en } pair when the label is
       a real phrase rather than a proper noun. */
    a.textContent = (link.label && typeof link.label === 'object')
      ? link.label[currentLang]
      : link.label;
    if (link.primary) a.className = 'primary';
    linksEl.appendChild(a);
  });

  updateGalleryDots();
  showImage(0);

  const many = (p.images || []).length > 1;
  const prev = document.getElementById('gallery-prev');
  const next = document.getElementById('gallery-next');
  if (prev) prev.style.display = many ? 'flex' : 'none';
  if (next) next.style.display = many ? 'flex' : 'none';

  document.getElementById('modal-overlay').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal-overlay').classList.add('hidden');
  document.body.style.overflow = '';
  currentProject = null;
}

function showImage(idx) {
  if (!currentProject || !currentProject.images) return;
  const imgs = currentProject.images;
  currentImgIdx = ((idx % imgs.length) + imgs.length) % imgs.length;
  const el = document.getElementById('modal-img');
  if (el) {
    el.src = imgs[currentImgIdx];
    el.alt = typeof currentProject.title === 'object' ? currentProject.title[currentLang] : currentProject.title;
  }
  document.querySelectorAll('.gallery-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentImgIdx);
  });
}

function changeImage(dir) { showImage(currentImgIdx + dir); }

function updateGalleryDots() {
  const dotsEl = document.getElementById('gallery-dots');
  if (!dotsEl || !currentProject) return;
  dotsEl.innerHTML = '';
  (currentProject.images || []).forEach((_, i) => {
    const dot = document.createElement('span');
    dot.className = 'gallery-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => showImage(i));
    dotsEl.appendChild(dot);
  });
}

/* ── STEAM WORKSHOP STATS ──────────────────────────────── */
/* assets/steam-stats.json is refreshed every 6h by the
   "Update Steam Workshop stats" GitHub Action. If the fetch
   fails we keep the values baked into the HTML. Those are
   rounded down, so they stay true as the counters climb.   */
function initSteamStats() {
  if (!document.querySelector('[data-steam]')) return;
  fetch('/assets/steam-stats.json', { cache: 'no-cache' })
    .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
    .then(data => {
      steamData = data;
      renderSteamStats();
    })
    .catch(() => { /* keep the static fallback values */ });
}

/* Round DOWN so the trailing "+" is always honest. */
function formatCount(n) {
  const fr = currentLang === 'fr';
  if (n >= 1e6) {
    const m = (Math.floor(n / 1e5) / 10).toFixed(1);
    return fr ? m.replace('.', ',') + ' M+' : m + 'M+';
  }
  if (n >= 1e3) {
    const k = Math.floor(n / 1e3);
    return fr ? k + ' K+' : k + 'K+';
  }
  return String(n);
}

function renderSteamStats() {
  if (!steamData) return;

  document.querySelectorAll('[data-steam]').forEach(el => {
    const value = el.dataset.steam
      .split('.')
      .reduce((obj, key) => (obj == null ? obj : obj[key]), steamData);
    if (typeof value === 'number') el.textContent = formatCount(value);
  });

  const stamp = document.getElementById('mod-updated');
  if (!stamp || !steamData.updated) return;
  const hours = Math.floor((Date.now() - new Date(steamData.updated)) / 3.6e6);
  if (!Number.isFinite(hours) || hours < 0) return;
  try {
    /* Intl renders 0 hours as "cette heure-ci" / "this hour", which reads
       oddly here, so use an explicit label for the under-an-hour case. */
    const rtf = new Intl.RelativeTimeFormat(currentLang, { numeric: 'auto' });
    const rel = hours < 1 ? i18n[currentLang].mod_updated_now
              : hours < 24 ? rtf.format(-hours, 'hour')
              : rtf.format(-Math.round(hours / 24), 'day');
    stamp.textContent = `${i18n[currentLang].mod_updated} · ${rel}`;
  } catch (e) { /* Intl unavailable, leave the plain label */ }
}

/* ── PORTFOLIO FILTERS ─────────────────────────────────── */
function initFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  if (!filterBtns.length) return;
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('[data-categories]').forEach(card => {
        if (filter === 'all') {
          card.classList.remove('portfolio-item-hidden');
        } else {
          const cats = (card.dataset.categories || '').split(' ');
          card.classList.toggle('portfolio-item-hidden', !cats.includes(filter));
        }
      });
    });
  });
}
