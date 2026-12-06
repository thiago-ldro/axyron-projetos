export type Locale='pt-BR'|'en-GB'|'es-ES';
export const locales=['pt-BR','en-GB','es-ES'] as const;
export const isLocale=(v:unknown):v is Locale=>typeof v==='string'&&(locales as readonly string[]).includes(v);
const translations:Record<string,[string,string]>={
  "Captura completa de ": ["Full page screenshot of ","Captura completa de "],
  "Pular para o conteúdo": [
    "Skip to content",
    "Saltar al contenido"
  ],
  "AXYRON.IA, início": [
    "AXYRON.IA, home",
    "AXYRON.IA, inicio"
  ],
  "Principal": [
    "Main navigation",
    "Navegación principal"
  ],
  "Início": [
    "Home",
    "Inicio"
  ],
  "Projetos": [
    "Projects",
    "Proyectos"
  ],
  "Soluções": [
    "Solutions",
    "Soluciones"
  ],
  "Site institucional": [
    "Corporate website",
    "Sitio corporativo"
  ],
  "Contato": [
    "Contact",
    "Contacto"
  ],
  "Desenvolvimento de sites e soluções digitais.": [
    "Web development and digital solutions.",
    "Desarrollo web y soluciones digitales."
  ],
  "Privacidade": [
    "Privacy",
    "Privacidad"
  ],
  "Painel": [
    "Dashboard",
    "Panel"
  ],
  "Não criamos apenas sites.": [
    "We don't just build websites.",
    "No solo creamos sitios web."
  ],
  "Criamos": [
    "We create",
    "Creamos"
  ],
  "experiências": [
    "digital",
    "experiencias"
  ],
  "digitais.": [
    "experiences.",
    "digitales."
  ],
  "Estratégia, design e tecnologia para transformar negócios e gerar oportunidades.": [
    "Strategy, design and technology to transform businesses and create opportunities.",
    "Estrategia, diseño y tecnología para transformar negocios y generar oportunidades."
  ],
  "Explorar projetos": [
    "Explore projects",
    "Explorar proyectos"
  ],
  "Quero um projeto exclusivo": [
    "Request a custom project",
    "Quiero un proyecto exclusivo"
  ],
  "ESTRATÉGIA · DESIGN · TECNOLOGIA": [
    "STRATEGY · DESIGN · TECHNOLOGY",
    "ESTRATEGIA · DISEÑO · TECNOLOGÍA"
  ],
  "Desça para explorar": [
    "Scroll to explore",
    "Desplázate para explorar"
  ],
  "Projeto em destaque": [
    "Featured project",
    "Proyecto destacado"
  ],
  "PROJETO INTERNACIONAL EM DESTAQUE": [
    "FEATURED INTERNATIONAL PROJECT",
    "PROYECTO INTERNACIONAL DESTACADO"
  ],
  "Projeto internacional · Reino Unido": [
    "International project · United Kingdom",
    "Proyecto internacional · Reino Unido"
  ],
  "Projetos no portfólio": [
    "Portfolio projects",
    "Proyectos en el portafolio"
  ],
  "Segmentos representados": [
    "Industries represented",
    "Sectores representados"
  ],
  "Experiência responsiva": [
    "Responsive experience",
    "Experiencia adaptable"
  ],
  "Desenvolvimento personalizado": [
    "Custom development",
    "Desarrollo personalizado"
  ],
  "Design exclusivo": [
    "Exclusive design",
    "Diseño exclusivo"
  ],
  "Experiência mobile": [
    "Mobile experience",
    "Experiencia móvil"
  ],
  "Integração com WhatsApp": [
    "WhatsApp integration",
    "Integración con WhatsApp"
  ],
  "Animações e interatividade": [
    "Animations and interactivity",
    "Animaciones e interactividad"
  ],
  "Automação de processos": [
    "Process automation",
    "Automatización de procesos"
  ],
  "Sistemas personalizados": [
    "Custom systems",
    "Sistemas personalizados"
  ],
  "Soluções adaptadas ao negócio": [
    "Solutions tailored to your business",
    "Soluciones adaptadas a tu negocio"
  ],
  "SOLUÇÕES DIGITAIS": [
    "DIGITAL SOLUTIONS",
    "SOLUCIONES DIGITALES"
  ],
  "Seu negócio pode ser o próximo.": [
    "Your business could be next.",
    "Tu negocio puede ser el próximo."
  ],
  "Desenvolvemos experiências digitais personalizadas para fortalecer sua marca, melhorar sua presença online e criar novas oportunidades de negócio.": [
    "We develop custom digital experiences to strengthen your brand, improve your online presence and create new business opportunities.",
    "Desarrollamos experiencias digitales a medida para fortalecer tu marca, mejorar tu presencia en línea y crear nuevas oportunidades de negocio."
  ],
  "DEMONSTRAÇÃO PERSONALIZADA": [
    "PERSONALISED DEMONSTRATION",
    "DEMOSTRACIÓN PERSONALIZADA"
  ],
  "Imagine sua empresa com um site assim.": [
    "Imagine your business with a website like this.",
    "Imagina tu empresa con un sitio así."
  ],
  "Solicite uma demonstração personalizada e descubra o que podemos desenvolver para a presença digital do seu negócio.": [
    "Request a personalised demonstration and discover what we can build for your business's digital presence.",
    "Solicita una demostración personalizada y descubre lo que podemos desarrollar para la presencia digital de tu negocio."
  ],
  "Quero uma demonstração sem compromisso": [
    "Request a no-obligation demo",
    "Quiero una demostración sin compromiso"
  ],
  "Portfólio completo.": [
    "Full portfolio.",
    "Portafolio completo."
  ],
  "GALERIA DE PROJETOS": [
    "PROJECT GALLERY",
    "GALERÍA DE PROYECTOS"
  ],
  "Ideias transformadas em experiências reais.": [
    "Ideas transformed into real experiences.",
    "Ideas transformadas en experiencias reales."
  ],
  "Explore alguns dos projetos desenvolvidos pela AXYRON e descubra como criamos soluções digitais para diferentes segmentos.": [
    "Explore some of AXYRON's projects and discover how we create digital solutions for different industries.",
    "Explora algunos de los proyectos de AXYRON y descubre cómo creamos soluciones digitales para distintos sectores."
  ],
  "Voltar aos projetos": [
    "Back to projects",
    "Volver a proyectos"
  ],
  "CONCEITO": [
    "CONCEPT",
    "CONCEPTO"
  ],
  "O projeto.": [
    "The project.",
    "El proyecto."
  ],
  "Identidade visual": [
    "Visual identity",
    "Identidad visual"
  ],
  "FUNCIONALIDADES": [
    "FEATURES",
    "FUNCIONALIDADES"
  ],
  "CAPTURAS REAIS": [
    "REAL SCREENSHOTS",
    "CAPTURAS REALES"
  ],
  "O site em dois formatos.": [
    "The website in two formats.",
    "El sitio en dos formatos."
  ],
  "Captura desktop de ": [
    "Desktop screenshot of ",
    "Captura de escritorio de "
  ],
  "Captura mobile de ": [
    "Mobile screenshot of ",
    "Captura móvil de "
  ],
  "Explorar as capturas": [
    "Explore screenshots",
    "Explorar las capturas"
  ],
  "PORTFÓLIO": [
    "PORTFOLIO",
    "PORTAFOLIO"
  ],
  "Outros projetos.": [
    "Other projects.",
    "Otros proyectos."
  ],
  "Seu próximo projeto começa com uma conversa.": [
    "Your next project starts with a conversation.",
    "Tu próximo proyecto comienza con una conversación."
  ],
  "Quero um projeto semelhante": [
    "Request a similar project",
    "Quiero un proyecto similar"
  ],
  "Projeto indisponível.": [
    "Project unavailable.",
    "Proyecto no disponible."
  ],
  "Projeto indisponível": [
    "Project unavailable",
    "Proyecto no disponible"
  ],
  "Explorar portfólio": [
    "Explore portfolio",
    "Explorar portafolio"
  ],
  "Solicitar demonstração": [
    "Request a demo",
    "Solicitar demostración"
  ],
  "O número comercial aguarda configuração. A mensagem da solicitação está disponível para copiar.": [
    "The business contact number is not yet configured. You can copy your enquiry message.",
    "El número comercial está pendiente de configuración. Puedes copiar el mensaje de solicitud."
  ],
  "Mensagem de solicitação": [
    "Enquiry message",
    "Mensaje de solicitud"
  ],
  "Mensagem copiada.": [
    "Message copied.",
    "Mensaje copiado."
  ],
  "Selecione e copie o texto da mensagem.": [
    "Select and copy the message text.",
    "Selecciona y copia el texto del mensaje."
  ],
  "Copiar mensagem": [
    "Copy message",
    "Copiar mensaje"
  ],
  "Fechar": [
    "Close",
    "Cerrar"
  ],
  "Abrir site original": [
    "Open original website",
    "Abrir sitio original"
  ],
  "Acesso restrito no site original": [
    "Access restricted on the original website",
    "Acceso restringido en el sitio original"
  ],
  "Captura aguardando substituição": [
    "Screenshot awaiting replacement",
    "Captura pendiente de sustitución"
  ],
  "Página completa": [
    "Full page",
    "Página completa"
  ],
  "Vídeo": [
    "Video",
    "Vídeo"
  ],
  "Ao vivo": [
    "Live",
    "En vivo"
  ],
  "Visualização de ": [
    "Preview of ",
    "Vista previa de "
  ],
  "Modo de visualização": [
    "Preview mode",
    "Modo de visualización"
  ],
  "Se o site bloquear a janela, selecione uma captura ou abra o site original.": [
    "If the website blocks the preview, select a screenshot or open the original website.",
    "Si el sitio bloquea la vista, selecciona una captura o abre el sitio original."
  ],
  "Visualizar projeto": [
    "Preview project",
    "Visualizar proyecto"
  ],
  "Todos": [
    "All",
    "Todos"
  ],
  "Filtrar projetos": [
    "Filter projects",
    "Filtrar proyectos"
  ],
  "Nenhum projeto disponível nesta seleção.": [
    "No projects available in this selection.",
    "No hay proyectos disponibles en esta selección."
  ],
  "Londres · Reino Unido": [
    "London · United Kingdom",
    "Londres · Reino Unido"
  ],
  "Reino Unido": [
    "United Kingdom",
    "Reino Unido"
  ],
  "Ver prévia": [
    "Preview",
    "Ver vista previa"
  ],
  "PROJETO INTERNACIONAL": [
    "INTERNATIONAL PROJECT",
    "PROYECTO INTERNACIONAL"
  ],
  "Ver projeto": [
    "View project",
    "Ver proyecto"
  ],
  "Visitar site": [
    "Visit website",
    "Visitar sitio"
  ],
  "Solicitar semelhante": [
    "Request similar",
    "Solicitar similar"
  ],
  "Exposição de projetos em desktop e mobile": [
    "Desktop and mobile project showcase",
    "Exposición de proyectos en escritorio y móvil"
  ],
  "DESKTOP E MOBILE": [
    "DESKTOP AND MOBILE",
    "ESCRITORIO Y MÓVIL"
  ],
  "Design em movimento.": [
    "Design in motion.",
    "Diseño en movimiento."
  ],
  "Escolher projeto": [
    "Choose a project",
    "Elegir proyecto"
  ],
  "Brasil": [
    "Brazil",
    "Brasil"
  ],
  "Itália": [
    "Italy",
    "Italia"
  ],
  "Estados Unidos": [
    "United States",
    "Estados Unidos"
  ],
  "Canadá": [
    "Canada",
    "Canadá"
  ],
  "Emirados Árabes Unidos": [
    "United Arab Emirates",
    "Emiratos Árabes Unidos"
  ],
  "Países atendidos pela AXYRON": [
    "Countries served by AXYRON",
    "Países atendidos por AXYRON"
  ],
  "Presença global": [
    "Global presence",
    "Presencia global"
  ],
  "Retomar movimento da faixa de países": [
    "Resume country ticker",
    "Reanudar la banda de países"
  ],
  "Pausar movimento da faixa de países": [
    "Pause country ticker",
    "Pausar la banda de países"
  ],
  "Clientes satisfeitos": [
    "Satisfied clients",
    "Clientes satisfechos"
  ],
  "Alcance estimado": [
    "Estimated reach",
    "Alcance estimado"
  ],
  " mil": [
    "k",
    " mil"
  ],
  "acessos": [
    "visits",
    "visitas"
  ],
  "Aumento de engajamento": [
    "Engagement increase",
    "Aumento de interacción"
  ],
  "Procura por agendamentos": [
    "Appointment enquiries",
    "Solicitudes de citas"
  ],
  "Indicadores de resultados": [
    "Performance indicators",
    "Indicadores de resultados"
  ],
  "Demonstração": [
    "Demo",
    "Demostración"
  ],
  "Projeto contratado": [
    "Client project",
    "Proyecto contratado"
  ],
  "Projeto de portfólio": [
    "Portfolio project",
    "Proyecto de portafolio"
  ],
  "Construção e Reformas · Reino Unido": [
    "Construction & renovation · United Kingdom",
    "Construcción y reformas · Reino Unido"
  ],
  "Construção e Reformas": [
    "Construction & renovation",
    "Construcción y reformas"
  ],
  "Projetos Internacionais": [
    "International projects",
    "Proyectos internacionales"
  ],
  "Barbearia · Londres, Reino Unido": [
    "Barbershop · London, United Kingdom",
    "Barbería · Londres, Reino Unido"
  ],
  "Barbearias": [
    "Barbershops",
    "Barberías"
  ],
  "Saúde e Odontologia": [
    "Healthcare & dentistry",
    "Salud y odontología"
  ],
  "Saúde e Clínicas": [
    "Healthcare & clinics",
    "Salud y clínicas"
  ],
  "Odontologia": [
    "Dentistry",
    "Odontología"
  ],
  "Arquitetura e Engenharia": [
    "Architecture & engineering",
    "Arquitectura e ingeniería"
  ],
  "Odontopediatria": [
    "Paediatric dentistry",
    "Odontopediatría"
  ],
  "Energia Renovável": [
    "Renewable energy",
    "Energía renovable"
  ],
  "Energia Solar": [
    "Solar energy",
    "Energía solar"
  ],
  "Arquitetura & Engenharia": [
    "Architecture & Engineering",
    "Arquitectura e ingeniería"
  ],
  "Website em inglês desenvolvido para a Right Builder Co., empresa de construção e reformas de Stockport e Greater Manchester, no Reino Unido.": [
    "An English-language website developed for Right Builder Co., a construction and renovation company in Stockport and Greater Manchester, UK.",
    "Sitio web en inglés desarrollado para Right Builder Co., empresa de construcción y reformas de Stockport y Greater Manchester, Reino Unido."
  ],
  "Website em inglês desenvolvido para a Right Builder Co., empresa de construção e reformas de Stockport e Greater Manchester, no Reino Unido. Apresenta serviços, portfólio de obras e solicitação de orçamento via WhatsApp.": [
    "An English-language website for Right Builder Co., a construction and renovation company in Stockport and Greater Manchester, UK. It presents services, a portfolio and quote requests via WhatsApp.",
    "Sitio web en inglés para Right Builder Co., empresa de construcción y reformas de Stockport y Greater Manchester, Reino Unido. Presenta servicios, obras y solicitudes de presupuesto por WhatsApp."
  ],
  "Presença digital com apresentação de serviços, portfólio de obras e solicitação de orçamento via WhatsApp.": [
    "A digital presence featuring services, completed projects and quote requests via WhatsApp.",
    "Presencia digital con servicios, portafolio de obras y solicitudes de presupuesto por WhatsApp."
  ],
  "Identidade original da empresa, com tipografia moderna e fotografias do catálogo de serviços.": [
    "The company's original identity, with modern typography and photographs from its service catalogue.",
    "Identidad original de la empresa, con tipografía moderna y fotografías del catálogo de servicios."
  ],
  "Website responsivo em inglês britânico": [
    "Responsive website in British English",
    "Sitio adaptable en inglés británico"
  ],
  "Catálogo com oito serviços e filtros": [
    "Catalogue of eight services with filters",
    "Catálogo de ocho servicios con filtros"
  ],
  "Galeria de fotografias de obras": [
    "Construction photo gallery",
    "Galería de fotografías de obras"
  ],
  "Formulário de orçamento integrado ao WhatsApp": [
    "Quote form integrated with WhatsApp",
    "Formulario de presupuesto integrado con WhatsApp"
  ],
  "Imagens otimizadas em WebP": [
    "Optimised WebP images",
    "Imágenes optimizadas en WebP"
  ],
  "Website em inglês para a Fabio Barber Shop, barbearia em Wembley, Londres, com apresentação de serviços, estilos de corte e solicitação de agendamento.": [
    "An English-language website for Fabio Barber Shop in Wembley, London, showcasing services, haircut styles and booking requests.",
    "Sitio web en inglés para Fabio Barber Shop, barbería en Wembley, Londres, con servicios, estilos de corte y solicitudes de cita."
  ],
  "Uma experiência digital para apresentar os serviços e facilitar o agendamento de clientes.": [
    "A digital experience to showcase services and make booking easier for customers.",
    "Una experiencia digital para presentar servicios y facilitar las citas de clientes."
  ],
  "Identidade editorial de barbearia, com tipografia contemporânea e apresentação de serviços.": [
    "An editorial barbershop identity, with contemporary typography and a service showcase.",
    "Identidad editorial de barbería, con tipografía contemporánea y presentación de servicios."
  ],
  "Apresentação de cortes e cuidados com a barba": [
    "Haircut and beard care showcase",
    "Presentación de cortes y cuidado de la barba"
  ],
  "Galeria de estilos": [
    "Style gallery",
    "Galería de estilos"
  ],
  "Solicitação de agendamento pelo WhatsApp": [
    "Booking requests via WhatsApp",
    "Solicitudes de cita por WhatsApp"
  ],
  "Informações de localização e perguntas frequentes": [
    "Location information and FAQs",
    "Información de ubicación y preguntas frecuentes"
  ],
  "Uma experiência digital voltada à odontologia, combinando identidade visual, apresentação institucional e facilidade de contato.": [
    "A digital experience focused on dentistry, combining visual identity, clinic presentation and easy contact.",
    "Una experiencia digital enfocada en odontología, que combina identidad visual, presentación institucional y facilidad de contacto."
  ],
  "Tipografia editorial, seções de odontologia em tons suaves e fotografia de destaque.": [
    "Editorial typography, softly coloured dental sections and prominent photography.",
    "Tipografía editorial, secciones odontológicas en tonos suaves y fotografía destacada."
  ],
  "Catálogo de tratamentos": [
    "Treatment catalogue",
    "Catálogo de tratamientos"
  ],
  "Formulário para agendamento": [
    "Appointment form",
    "Formulario de citas"
  ],
  "Galeria institucional": [
    "Clinic gallery",
    "Galería institucional"
  ],
  "Perguntas frequentes": [
    "Frequently asked questions",
    "Preguntas frecuentes"
  ],
  "Uma proposta digital para clínicas que desejam fortalecer sua presença online e apresentar seus serviços de maneira moderna e profissional.": [
    "A digital concept for clinics that want to strengthen their online presence and present services in a modern, professional way.",
    "Una propuesta digital para clínicas que desean fortalecer su presencia en línea y presentar sus servicios de forma moderna y profesional."
  ],
  "Composição editorial para apresentar a clínica, a equipe e seus canais de atendimento.": [
    "An editorial layout presenting the clinic, its team and contact channels.",
    "Composición editorial para presentar la clínica, el equipo y sus canales de atención."
  ],
  "Seleção de atendimentos": [
    "Service selection",
    "Selección de servicios"
  ],
  "Apresentação da equipe": [
    "Team presentation",
    "Presentación del equipo"
  ],
  "Agendamento de consulta": [
    "Appointment booking",
    "Reserva de consulta"
  ],
  "Localização e perguntas frequentes": [
    "Location and FAQs",
    "Ubicación y preguntas frecuentes"
  ],
  "Uma experiência digital desenvolvida para aproximar pacientes da clínica, apresentar seus diferenciais e facilitar o contato.": [
    "A digital experience designed to connect patients with the clinic, highlight its strengths and make contact easier.",
    "Una experiencia digital desarrollada para acercar pacientes a la clínica, presentar sus ventajas y facilitar el contacto."
  ],
  "Identidade editorial odontológica e uma narrativa de cuidado por etapas.": [
    "Editorial dental identity and a step-by-step care narrative.",
    "Identidad editorial odontológica y narrativa de atención por etapas."
  ],
  "Áreas de atendimento": [
    "Treatment areas",
    "Áreas de atención"
  ],
  "Galeria da clínica": [
    "Clinic gallery",
    "Galería de la clínica"
  ],
  "Perfil da equipe": [
    "Team profiles",
    "Perfiles del equipo"
  ],
  "Fluxo de avaliação": [
    "Assessment process",
    "Proceso de evaluación"
  ],
  "Uma experiência visual desenvolvida para valorizar projetos, conceitos arquitetônicos, processos criativos e soluções de engenharia.": [
    "A visual experience designed to showcase projects, architectural concepts, creative processes and engineering solutions.",
    "Una experiencia visual desarrollada para destacar proyectos, conceptos arquitectónicos, procesos creativos y soluciones de ingeniería."
  ],
  "Imagens amplas de arquitetura e composições assimétricas para os projetos em estudo.": [
    "Large architectural images and asymmetric layouts for the projects presented.",
    "Imágenes amplias de arquitectura y composiciones asimétricas para los proyectos presentados."
  ],
  "Galeria de projetos": [
    "Project gallery",
    "Galería de proyectos"
  ],
  "Apresentação do processo criativo": [
    "Creative process presentation",
    "Presentación del proceso creativo"
  ],
  "Conteúdo de arquitetura, urbanismo e engenharia": [
    "Architecture, urban planning and engineering content",
    "Contenido de arquitectura, urbanismo e ingeniería"
  ],
  "Uma experiência digital temática de super-heróis, com linguagem lúdica e comunicação acolhedora para toda a família.": [
    "A superhero-themed digital experience, with playful language and welcoming communication for the whole family.",
    "Una experiencia digital temática de superhéroes, con lenguaje lúdico y comunicación acogedora para toda la familia."
  ],
  "Estética de quadrinhos em azul, vermelho e amarelo, com um dentinho herói original.": [
    "Comic-book styling in blue, red and yellow, with an original tooth superhero.",
    "Estética de cómic en azul, rojo y amarillo, con un diente superhéroe original."
  ],
  "Minijogo de escovação com certificado": [
    "Toothbrushing mini-game with a certificate",
    "Minijuego de cepillado con certificado"
  ],
  "Missões interativas de atendimento": [
    "Interactive care missions",
    "Misiones interactivas de atención"
  ],
  "Narrativa animada na rolagem": [
    "Scroll-animated storytelling",
    "Narrativa animada al desplazarse"
  ],
  "WhatsApp e mapa sob demanda": [
    "WhatsApp and on-demand map",
    "WhatsApp y mapa bajo demanda"
  ],
  "Uma proposta digital interativa voltada à apresentação da energia solar, economia e soluções sustentáveis.": [
    "An interactive digital concept presenting solar energy, savings and sustainable solutions.",
    "Una propuesta digital interactiva para presentar energía solar, ahorro y soluciones sostenibles."
  ],
  "Narrativa visual em torno do sol e explicações ilustradas sobre energia fotovoltaica.": [
    "Visual storytelling centred on the sun and illustrated explanations of photovoltaic energy.",
    "Narrativa visual en torno al sol y explicaciones ilustradas sobre energía fotovoltaica."
  ],
  "Simulação de economia": [
    "Savings simulator",
    "Simulador de ahorro"
  ],
  "Explicação visual da geração de energia": [
    "Visual explanation of energy generation",
    "Explicación visual de la generación de energía"
  ],
  "Serviços e opções de instalação": [
    "Services and installation options",
    "Servicios y opciones de instalación"
  ],
  "Solicitação de orçamento": [
    "Quote request",
    "Solicitud de presupuesto"
  ],
  "Contagem de interações": [
    "Interaction counting",
    "Recuento de interacciones"
  ],
  "O portfólio registra o projeto, o tipo de clique e o momento do evento para produzir contagens agregadas. O registro do portfólio não inclui nome, e-mail, identificador de visitante ou IP. A hospedagem usa dados técnicos para entregar e proteger o site.": [
    "The portfolio records the project, click type and event time to produce aggregate counts. Portfolio records do not include names, email addresses, visitor identifiers or IP addresses. The hosting service uses technical data to deliver and protect the website.",
    "El portafolio registra el proyecto, el tipo de clic y el momento del evento para generar recuentos agregados. El registro no incluye nombre, correo electrónico, identificador del visitante ni IP. El alojamiento utiliza datos técnicos para entregar y proteger el sitio."
  ],
  "Serviços externos": [
    "External services",
    "Servicios externos"
  ],
  "Ao visitar um projeto, abrir uma visualização ao vivo ou continuar pelo WhatsApp, você se conecta ao serviço escolhido, conforme a política dele. A mensagem preparada no navegador é enviada quando você confirma no WhatsApp.": [
    "When you visit a project, open a live preview or continue via WhatsApp, you connect to the selected service under its own policy. The message prepared in your browser is sent when you confirm it in WhatsApp.",
    "Al visitar un proyecto, abrir una vista en vivo o continuar por WhatsApp, te conectas al servicio elegido según su política. El mensaje preparado en el navegador se envía cuando lo confirmas en WhatsApp."
  ],
  "Painel administrativo": [
    "Administration dashboard",
    "Panel administrativo"
  ],
  "O painel usa uma conta autorizada e armazena apenas a sessão necessária para a edição do portfólio.": [
    "The dashboard uses an authorised account and stores only the session required to edit the portfolio.",
    "El panel utiliza una cuenta autorizada y almacena únicamente la sesión necesaria para editar el portafolio."
  ],
  "Preferência de idioma": [
    "Language preference",
    "Preferencia de idioma"
  ],
  "O país estimado pela hospedagem e o idioma do navegador ajudam a selecionar o idioma inicial. A escolha manual é lembrada por um cookie de preferência de idioma.": [
    "The hosting provider's estimated country and browser language help select the initial language. Your manual selection is remembered in a language preference cookie.",
    "El país estimado por el alojamiento y el idioma del navegador ayudan a seleccionar el idioma inicial. La elección manual se recuerda mediante una cookie de preferencia de idioma."
  ],
  "Portfólio AXYRON | Desenvolvimento de Sites e Experiências Digitais": [
    "AXYRON Portfolio | Websites and Digital Experiences",
    "Portafolio AXYRON | Desarrollo Web y Experiencias Digitales"
  ],
  "Conheça os projetos desenvolvidos pela AXYRON. Sites personalizados, design premium e soluções digitais para empresas de diferentes segmentos.": [
    "Explore AXYRON's projects. Custom websites, premium design and digital solutions for businesses across industries.",
    "Conoce los proyectos de AXYRON. Sitios personalizados, diseño premium y soluciones digitales para empresas de distintos sectores."
  ],
  "Portfólio": [
    "Portfolio",
    "Portafolio"
  ]
};
export const t=(locale:Locale,value:string):string=>locale==='pt-BR'?value:translations[value]?.[locale==='en-GB'?0:1]??value;
const spanish=new Set(['ES','MX','AR','BO','CL','CO','CR','CU','DO','EC','SV','GT','HN','NI','PA','PY','PE','PR','UY','VE','GQ']);
export function detectLocale(saved:string|undefined,country:string|null,accept:string|null):Locale{if(isLocale(saved))return saved;const code=country?.toUpperCase();if(code==='BR'||code==='PT')return 'pt-BR';if(code&&spanish.has(code))return 'es-ES';if(code&&/^[A-Z]{2}$/.test(code)&&!['XX','ZZ'].includes(code))return 'en-GB';const preferences=(accept||'').split(',').map((part,index)=>{const [tag,...params]=part.trim().toLowerCase().split(';');const q=Number(params.find(x=>x.trim().startsWith('q='))?.split('=')[1]??1);return {tag,q,index};}).filter(x=>x.q>0).sort((a,b)=>b.q-a.q||a.index-b.index);for(const {tag} of preferences){if(tag==='pt'||tag.startsWith('pt-'))return 'pt-BR';if(tag==='es'||tag.startsWith('es-'))return 'es-ES';if(tag==='en'||tag.startsWith('en-'))return 'en-GB';}return 'pt-BR';}
export function enquiryMessage(locale:Locale,name?:string){const message=locale==='en-GB'?'Hello! I found the AXYRON portfolio and would like to request a personalised website demonstration for my business.':locale==='es-ES'?'¡Hola! Conocí el portafolio de AXYRON y me gustaría solicitar una demostración web personalizada para mi empresa.':'Olá! Conheci o portfólio da AXYRON e gostaria de solicitar uma demonstração de site personalizada para minha empresa.';return message+(name?(locale==='en-GB'?' I was interested in the '+name+' project.':locale==='es-ES'?' Me llamó la atención el proyecto '+name+'.':' O projeto '+name+' chamou minha atenção.'):'');}
