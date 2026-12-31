// Líderes (se muestran en el inicio) y speakers (en /speakers/). Nombres, cargos y charlas: tal como el grupo los anunció en Meetup (consultado el 30 de diciembre de 2026).
// Líderes: la foto va en public/img/retratos/<id>.webp (cuadrada, hasta 440 px; foto real, sin retoques, de su perfil o de un afiche de Meetup); «corto» es el cargo de la tarjeta y «redes» añade los botones (solo direcciones confirmadas).
// Speakers: public/img/personas/<id>.webp (256 × 256). Sin foto, la tarjeta muestra un símbolo de la marca.
export type Persona = { id: string; nombre: string; cargo?: string; corto?: string; texto?: string; redes?: { linkedin?: string; github?: string }; sinFoto?: true; charlas: [titulo: string, encuentro: string][] };

export const LIDERES: Persona[] = [
  { id: "juan-jose-miranda", nombre: "Juan Jose Miranda", cargo: "AWS Community Builder", texto: "Organiza el grupo en Meetup y convierte la arquitectura en un juego de cartas.", charlas: [["AWS Architecture Challenge: el desafío de las cartas", "317893739"], ["Cloud Queens, módulos 11 a 13", "314499605"]] },
  { id: "sergio-guillen", nombre: "Sergio Guillen Mantilla", cargo: "DevOps Engineer en Cloudreams", corto: "DevOps Engineer", redes: { github: "https://github.com/donkeysharp" }, texto: "Habla de Kubernetes, serverless y proyectos open source como DonkeyVPN.", charlas: [["Aprende a proteger tu cluster EKS... atacándolo", "317060565"], ["Lambda + Golang: tu primera función serverless", "313791742"], ["DonkeyVPN: de una misión de GTA a un proyecto open source", "311577103"], ["AWS para Frontend Developers", "302422652"]] },
  { id: "sara-salazar", nombre: "Sara Salazar", cargo: "AI Engineer y líder de AWS Girls", corto: "AI Engineer", texto: "Acompaña a quienes dan sus primeros pasos en la nube con Cloud Queens.", charlas: [["Cloud Queens: AWS Cloud Foundations", "314295852"]] },
  { id: "rodolfo-catunta", nombre: "Rodolfo Catunta", cargo: "Backend Software Developer en CodeRoad", corto: "Backend Developer", texto: "Comparte cómo desarrollar software a partir de especificaciones.", charlas: [["Spec Driven Development con Kiro", "317060565"]] },
  { id: "oscar-campohermoso", nombre: "Oscar Campohermoso Berdeja", cargo: "Organizador", texto: "Forma parte del equipo que lidera el grupo y organiza sus encuentros.", charlas: [] },
];

/** Del encuentro más reciente al más antiguo. */
export const SPEAKERS: Persona[] = [
  { id: "moises-silva", nombre: "Moisés Silva", charlas: [["Orca: orquestación de agentes", "317893739"]] },
  { id: "hardy-beltran", nombre: "Hardy Beltran", cargo: "Linuxero en Jaltana", charlas: [["Fue sin querer, queriendo: el arte de romper producción", "317060565"]] },
  { id: "manuela-ballen", nombre: "Manuela Andrea Ballén", cargo: "AWS Sales Engineer", charlas: [["Agentes de IA en Amazon EKS: del diseño a la consola", "316248126"]] },
  { id: "samuel-palacios", nombre: "Samuel Palacios", cargo: "Tech Engineer", charlas: [["Cómo orquestar cargas de trabajo en AWS con Nomad", "316248126"]] },
  { id: "yamil-urbina", nombre: "Yamil Urbina", cargo: "Senior DevOps Engineer en Cisco ThousandEyes", charlas: [["DevOps en la nube de AWS y GitHub Actions", "316188061"], ["AWS DevOps Bootcamp", "315290244"], ["Construyendo una plataforma de ingeniería", "311577103"]] },
  { id: "alex-flores", nombre: "Alex Flores", cargo: "DevOps Engineer y AWS Community Builder", charlas: [["AWS DevOps Bootcamp", "315290244"], ["No soy experto en redes, pero AWS dice que sí", "314443827"], ["Migración de monolito a Kubernetes EKS", "303827248"]] },
  { id: "melany-estevez", nombre: "Melany Estevez", charlas: [["Comunidades AWS, traspasando las fronteras", "314443827"], ["Cluster Networking con Amazon VPC CNI", "310462970"], ["Conoce las funciones Lambda de AWS", "301832087"]] },
  { id: "andres-rodriguez", nombre: "Andrés Rodriguez", charlas: [["Agentes de Claude aplicados a la ingeniería de datos", "314443827"]] },
  { id: "luis-angel-huanca", nombre: "Luis Angel Huanca", cargo: "Captain del AWS Cloud Club UCB", charlas: [["Cloud Queens, módulos 11 a 13", "314499605"]] },
  { id: "afu-tse", nombre: "Afu Tse", cargo: "DevOps Engineer y AWS Community Builder", charlas: [["OpenClaw en AWS: enfoque práctico con consola y CDK", "314342023"]] },
  { id: "rocio-baigorria", nombre: "Rocío Baigorria", cargo: "Data Engineer y colíder de AWS Girls Argentina", charlas: [["Data Lakes sin freno: S3, Glue y Athena", "314342023"]] },
  { id: "laura-sainz", nombre: "Laura Sainz Miranda", cargo: "DevOps Engineer y líder de AWS Girls", charlas: [["Cloud Queens: AWS Cloud Foundations", "314295852"], ["Taller sobre Docker y AWS ECS", "301207137"]] },
  { id: "genesis-tapia", nombre: "Génesis Tapia", cargo: "Jr. Software Engineer, equipo del AWS Cloud Club", charlas: [["Cloud Queens: AWS Cloud Foundations", "314295852"]] },
  { id: "gustavo-romero", nombre: "Gustavo Romero", cargo: "AWS Golden Jacket y AWS Community Builder", charlas: [["Next-gen AI: automatizar browsers con Amazon Nova Act", "311577103"], ["El camino a Community Builder", "311289558"]] },
  { id: "freddy-condori", nombre: "Freddy Condori Chavez", charlas: [["DevSecOps desde el inicio", "311577103"], ["Amazon Q, un integrante más en tu equipo", "310642706"]] },
  { id: "luisa-jaimes", nombre: "Luisa Jaimes", cargo: "Sr. Data Engineer en Nyvia y docente del Tecnológico de Monterrey", charlas: [["Organiza tus datos y toma el control", "310931115"]] },
  { id: "ana-barragan", nombre: "Ana Milena Barragán Charry", cargo: "Solutions Architect en AWS y fundadora de AWS Women Colombia", charlas: [["MasterClass de GenAI", "310931090"]] },
  { id: "sofia-romero", nombre: "Sofía Romero", cargo: "Senior Principal Chief Architect LATAM en Red Hat", charlas: [["Making AI a first world citizen in Kubernetes with LLM-d", "310931020"]] },
  { id: "jhordy-arias", nombre: "Jhordy Arias", sinFoto: true, charlas: [["Pensamiento QA en Data", "310462970"]] },
  { id: "mauricio-illanes", nombre: "Mauricio Illanes", sinFoto: true, charlas: [["Solo los datos pueden salvarnos: AWS y Databricks", "310462970"]] },
  { id: "miguel-frade", nombre: "Miguel Frade", charlas: [["DynamoDB Good Practices From Experience", "308142834"]] },
  { id: "max-zeballos", nombre: "Max Zeballos", charlas: [["AWS: curso introductorio intensivo", "307607859"]] },
  { id: "alexis-velasquez", nombre: "Alexis Velasquez", cargo: "FinOps", charlas: [["Optimizando costos con herramientas de AWS", "303827566"]] },
  { id: "nicolai-abruzzese", nombre: "Nicolai Abruzzese", cargo: "Arquitecto de Software", charlas: [["Startup la luz dentro de ti, no dejes que se apague", "303827379"]] },
  { id: "ever-argollo", nombre: "Ever Argollo", cargo: "DevOps Engineer", charlas: [["Estrategias de migración a la nube, las 7R", "303827214"], ["Cómo las certificaciones AWS impulsan tu carrera", "297944491"]] },
  { id: "szymon-kochanski", nombre: "Szymon Kochański", cargo: "Cloud Solutions Architect en AWS Alemania", sinFoto: true, charlas: [["Workshop AWS Serverless", "297121434"]] },
];
