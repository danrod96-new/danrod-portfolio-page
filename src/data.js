// Content sourced from the resume (October 2026, EN and ES), github.com/danrod96, github.com/danrod96-new
// and drupal.org/u/danrod. Edit here; the components render whatever is in this file.
// Translatable values are { en, es }; plain values (names, URLs, tags) are shared by both languages.

export const profile = {
  name: 'Daniel Rodriguez',
  handle: 'danrod',
  email: 'danrodsec@proton.me',
  title: { en: 'Full Stack Web Developer', es: 'Desarrollador Web Full Stack' },
  roles: {
    en: ['Drupal Developer', 'Full Stack Web Developer', 'React / JavaScript Developer', 'DevOps & Linux Sysadmin', 'Drupal Contributor'],
    es: ['Desarrollador Drupal', 'Desarrollador Web Full Stack', 'Desarrollador React / JavaScript', 'DevOps y Administrador Linux', 'Contribuidor de Drupal'],
  },
  location: {
    en: 'Bogotá, Colombia / Ottawa, Canada · Remote worldwide',
    es: 'Bogotá, Colombia / Ottawa, Canadá · Remoto para todo el mundo',
  },
  summary: {
    en: 'Computer Science Engineer with 15+ years building and maintaining scalable websites and applications — most of them on Drupal, from Drupal 6 all the way to Drupal 11. I contribute modules, patches and documentation to the Drupal ecosystem, care deeply about accessibility (WCAG 2.0 AA / AODA), and bring a decade of GNU/Linux system administration to every deployment.',
    es: 'Ingeniero en Ciencias de la Computación con más de 15 años construyendo y manteniendo sitios web y aplicaciones escalables, la mayoría en Drupal, desde Drupal 6 hasta Drupal 11. Contribuyo con módulos, patches y documentación al ecosistema de Drupal, me importa mucho la accesibilidad (WCAG 2.0 AA / AODA) y aporto una década de experiencia como administrador de sistemas GNU/Linux a cada despliegue.',
  },
  learning: {
    en: 'Currently mastering ReactJS and learning Golang.',
    es: 'Actualmente perfeccionando ReactJS y aprendiendo Golang.',
  },
  // Shown at the top of the home page. Set `open` to false to hide the "available" line and the kinds of work.
  availability: {
    open: true,
    kinds: {
      en: ['Contract & freelance', 'Full-time roles', 'Drupal maintenance & support', 'Migrations & upgrades'],
      es: ['Contratos y freelance', 'Empleo de tiempo completo', 'Mantenimiento y soporte de Drupal', 'Migraciones y actualizaciones'],
    },
  },
  links: {
    github: 'https://github.com/danrod96-new',
    githubOld: 'https://github.com/danrod96',
    drupal: 'https://www.drupal.org/u/danrod',
    linkedin: 'https://www.linkedin.com/in/daniel-rodriguez-38951884/',
    coffee: 'https://www.buymeacoffee.com/danrod',
  },
}

// Contact form messages go through Web3Forms (https://web3forms.com), which emails them on.
// The access key is meant to be public: it can only send to the inbox it was created for.
export const contactForm = {
  endpoint: 'https://api.web3forms.com/submit',
  accessKey: '3969a1b9-52b1-4186-9fbd-2f9b1f46195e',
}

export const stats = [
  { value: 15, suffix: '+', label: { en: 'Years in web & Linux', es: 'Años en web y Linux' } },
  { value: 14, suffix: '', label: { en: 'Drupal.org projects', es: 'Proyectos en Drupal.org' } },
  { value: 217000, suffix: '+', label: { en: 'Installs of modules I work on', es: 'Instalaciones de módulos en los que trabajo' }, format: 'k' },
  { value: 6, suffix: '', label: { en: 'Drupal majors (6 → 11)', es: 'Versiones de Drupal (6 → 11)' } },
]

export const experience = [
  {
    role: { en: 'Web Developer', es: 'Desarrollador Web' },
    company: 'OPTASY Inc.',
    period: { en: 'Sep 2021 – Present', es: 'Sep 2021 – Actualidad' },
    start: 2021,
    kind: 'drupal',
    highlights: {
      en: [
        'Custom cheque/wire payment gateway for the givegreen.com donation platform (Drupal Commerce 2, Drupal 10) with a new Vue.js module.',
        'Maintainer of the SShop Commerce theme — migrated its build from Gulp to Dart Sass.',
        'Upgraded OPTASY-maintained contrib modules to Drupal 9, 10 and 11.',
        'REST API endpoints on Drupal 9 powering a mobile app for foodies and restaurant owners.',
        'Node.js + Google Maps API app that plots markers from a Google Spreadsheet.',
        'Maintainer of Gutenberg AI Tools, a React/JSX block that brings AI prompts into the editor.',
        'WordPress maintenance, plugin/security updates and theming for kirkorarchitects.com and choosecanadaorganic.ca.',
      ],
      es: [
        'Pasarela de pago personalizada para pagos con cheque/transferencia en la plataforma de donaciones givegreen.com (Drupal Commerce 2, Drupal 10), con un nuevo módulo en Vue.js.',
        'Mantenimiento del theme SShop para Drupal Commerce: migré su compilación de Gulp a Dart Sass.',
        'Actualicé los módulos contribuidos mantenidos por OPTASY para Drupal 9, 10 y 11.',
        'Endpoints de API REST en Drupal 9 como backend de una aplicación móvil para amantes de la comida y dueños de restaurantes.',
        'Aplicación en Node.js + API de Google Maps que dibuja marcadores a partir de una hoja de cálculo de Google.',
        'Mantenimiento de Gutenberg AI Tools, un bloque en React/JSX que lleva prompts de IA al editor.',
        'Mantenimiento de WordPress, actualizaciones de plugins y seguridad, y cambios de theming para kirkorarchitects.com y choosecanadaorganic.ca.',
      ],
    },
    tags: ['Drupal Commerce', 'Vue.js', 'React', 'REST', 'WordPress', 'Google Maps API', 'Solr'],
  },
  {
    role: { en: 'Senior Drupal Developer', es: 'Desarrollador Senior de Drupal' },
    company: 'Cyan Solutions',
    period: { en: 'Mar 2019 – Sep 2023', es: 'Mar 2019 – Sep 2023' },
    start: 2019,
    kind: 'drupal',
    highlights: {
      en: [
        'Built opto.ca from scratch on Drupal 8 with a Bootstrap 5 sub-theme, plus custom Eye Health Library and Find a Doc modules.',
        'Built the Drupal 10 site for the CAO Vision at Work campaign (visionatwork.ca): Bootstrap 5 sub-theme, a glasses catalog for people with vision impairment and the Find a Doc tool (Wicket AI integration).',
        'Built the CAO “Don’t lose sight” campaign site (dontlosesight.ca): Bootstrap 5 sub-theme, reusable Paragraphs components and Elasticsearch indexing for the Information Hub.',
        'Stripe-backed donation gateway for Beechwood Cemetery on Drupal Commerce 2.',
        'Drupal 8 → 9/10 upgrades with Composer, patches and refactored custom modules.',
        'Ran the company Linux server and GitLab CI/CD pipelines for live/stage deployments.',
        'Helped launch the Association of Justice Counsel site (ajc-ajj.ca): refactored the intake form with conditional rules, fixed outgoing email formatting and hardened the deployment workflow.',
        'Built a student registration workflow for opto.ca that connects to the Wicket API with admin approve/deny.',
        'Fixed global search on coach.ca: exclusion rules and a hook that keeps EN/FR results apart.',
        'Set up SSO between a client Drupal site and their Azure authentication.',
        'Automated QA with Selenium and PHPUnit (Unit, Kernel, Functional, FunctionalJavascript).',
      ],
      es: [
        'Construí opto.ca desde cero en Drupal 8 con un subtema Bootstrap 5 y módulos personalizados para Eye Health Library y Find a Doc.',
        'Construí el sitio en Drupal 10 de la campaña Vision at Work de la CAO (visionatwork.ca): subtema Bootstrap 5, un catálogo de gafas para personas con discapacidad visual y la herramienta Find a Doc (integración con Wicket AI).',
        'Construí el sitio de la campaña “Don’t lose sight” de la CAO (dontlosesight.ca): subtema Bootstrap 5, componentes reutilizables con Paragraphs e indexación con Elasticsearch para el Information Hub.',
        'Pasarela de donaciones con Stripe para Beechwood Cemetery sobre Drupal Commerce 2.',
        'Actualizaciones de Drupal 8 a 9/10 con Composer, patches y refactorización de módulos personalizados.',
        'Administré el servidor Linux de la empresa y los pipelines de GitLab CI/CD para despliegues a producción y staging.',
        'Ayudé a lanzar el sitio de la Association of Justice Counsel (ajc-ajj.ca): refactoricé el formulario de admisión con reglas condicionales, corregí el formato de los correos salientes y mejoré el flujo de despliegue.',
        'Implementé un flujo de registro de estudiantes para opto.ca conectado a la API de Wicket, con aprobación o rechazo por parte de los administradores.',
        'Corregí la búsqueda global de coach.ca: reglas de exclusión y un hook que separa los resultados en inglés y francés.',
        'Configuré SSO entre el sitio Drupal de un cliente y su autenticación de Azure.',
        'QA automatizado con Selenium y PHPUnit (Unit, Kernel, Functional, FunctionalJavascript).',
      ],
    },
    tags: ['Drupal 8/9/10/11', 'Stripe', 'Bootstrap 5', 'Wicket API', 'Elasticsearch', 'Azure SSO', 'GitLab CI/CD', 'PHPUnit'],
  },
  {
    role: { en: 'Drupal Developer', es: 'Desarrollador Drupal' },
    company: 'OpenConcept Consulting',
    period: { en: 'Dec 2017 – Mar 2019', es: 'Dic 2017 – Mar 2019' },
    start: 2017,
    kind: 'drupal',
    highlights: {
      en: [
        'Part of the team that built cnib.ca, implementing UX and WCAG 2.0 AA improvements.',
        'Mobile-first, modular Drupal 8 themes with SASS and custom Twig layouts.',
        'Selenium + axe-core automation to catch and fix accessibility issues.',
        'Patches for Drupal core and contrib modules.',
      ],
      es: [
        'Parte del equipo que construyó cnib.ca, implementando mejoras de UX y de accesibilidad WCAG 2.0 AA.',
        'Temas de Drupal 8 modulares y mobile-first con SASS y plantillas Twig personalizadas.',
        'Automatización con Selenium + axe-core para detectar y corregir problemas de accesibilidad.',
        'Patches para el core de Drupal y módulos contribuidos.',
      ],
    },
    tags: ['Drupal 7/8', 'WCAG 2.0 AA', 'axe-core', 'Twig', 'SASS'],
  },
  {
    role: { en: 'Drupal Developer (Contractor)', es: 'Desarrollador Drupal (contratista)' },
    company: { en: 'University of Ottawa — LeverageTek', es: 'Universidad de Ottawa — LeverageTek' },
    period: { en: 'Sep 2016 – Aug 2017', es: 'Sep 2016 – Ago 2017' },
    start: 2016,
    kind: 'drupal',
    highlights: {
      en: [
        'Migrated Faculty of Medicine HTML4 sites to the uOttawa Drupal 7 platform.',
        'Bilingual (EN/FR) SEO and accessibility; validated against AODA requirements.',
        'Remediated PDF and Word documents for screen readers.',
      ],
      es: [
        'Migré los sitios en HTML4 de la Facultad de Medicina a la plataforma Drupal 7 de uOttawa.',
        'SEO y accesibilidad bilingüe (inglés/francés), validados según los requisitos de AODA.',
        'Corregí documentos PDF y Word para que fueran accesibles con lectores de pantalla.',
      ],
    },
    tags: ['Drupal 7', 'AODA', 'Bilingual', 'Migration'],
  },
  {
    role: { en: 'Application Administrator', es: 'Administrador de Aplicaciones' },
    company: { en: 'Colombian Ministry of Education', es: 'Ministerio de Educación de Colombia' },
    period: { en: 'Sep 2015 – Mar 2016', es: 'Sep 2015 – Mar 2016' },
    start: 2015,
    kind: 'ops',
    highlights: {
      en: [
        'Linux server operations: backups, services, packages, cron and security policies.',
        'Bash automation for log analysis and app moves across servers.',
        'Deployed and debugged apps on Apache, NGINX, Tomcat, JBoss and IHS.',
      ],
      es: [
        'Operación de servidores Linux: backups, servicios, paquetes, cron y políticas de seguridad.',
        'Automatización en Bash para análisis de logs y traslado de aplicaciones entre servidores.',
        'Despliegue y depuración de aplicaciones en Apache, NGINX, Tomcat, JBoss e IHS.',
      ],
    },
    tags: ['Linux', 'Bash', 'JBoss', 'NGINX'],
  },
  {
    role: { en: 'Web Architect', es: 'Arquitecto Web' },
    company: 'E-SINERGIA SAS',
    period: { en: 'Apr 2014 – Aug 2015', es: 'Abr 2014 – Ago 2015' },
    start: 2014,
    kind: 'drupal',
    highlights: {
      en: [
        'Custom Drupal 6/7 modules and Bootstrap 3 / Zen sub-themes.',
        'SOAP and REST web services for authentication.',
        'Managed the Git and AWS infrastructure for client sites.',
      ],
      es: [
        'Módulos personalizados de Drupal 6/7 y subtemas Bootstrap 3 / Zen.',
        'Servicios web SOAP y REST para autenticación.',
        'Administré la infraestructura de Git y AWS de los sitios de los clientes.',
      ],
    },
    tags: ['Drupal 6/7', 'SOAP', 'REST', 'AWS'],
  },
  {
    role: { en: 'Unix System Administrator', es: 'Administrador de Sistemas Unix' },
    company: 'Getronics — Citibank Colombia',
    period: { en: 'Dec 2012 – Sep 2013', es: 'Dic 2012 – Sep 2013' },
    start: 2012,
    kind: 'ops',
    highlights: {
      en: [
        'Operated a datacenter of 20+ HP-UX, Solaris, AIX and RHEL servers.',
        'Applied Citibank HQ security policies; coordinated hardware work with IBM, Oracle and Dell.',
      ],
      es: [
        'Operé un datacenter de más de 20 servidores HP-UX, Solaris, AIX y RHEL.',
        'Apliqué las políticas de seguridad de la casa matriz de Citibank y coordiné cambios de hardware con IBM, Oracle y Dell.',
      ],
    },
    tags: ['HP-UX', 'Solaris', 'AIX', 'RHEL'],
  },
  {
    role: { en: 'Drupal Developer', es: 'Desarrollador Drupal' },
    company: 'WIT Solutions SAS',
    period: { en: 'Jun 2012 – Oct 2012', es: 'Jun 2012 – Oct 2012' },
    start: 2012,
    kind: 'drupal',
    highlights: {
      en: [
        'Built the Drupal 7 site for the nationwide radio station BluRadio.',
        'HTML5/jQuery live radio player that worked on Android, iOS and BlackBerry PlayBook.',
      ],
      es: [
        'Construí el sitio en Drupal 7 de la emisora de radio nacional BluRadio.',
        'Reproductor de radio en vivo en HTML5/jQuery que funcionaba en Android, iOS y BlackBerry PlayBook.',
      ],
    },
    tags: ['Drupal 7', 'HTML5 audio', 'Omega'],
  },
  {
    role: { en: 'Support Engineer & Web Developer', es: 'Ingeniero de Soporte y Desarrollador Web' },
    company: 'CEET (El Tiempo)',
    period: { en: 'Mar 2010 – May 2012', es: 'Mar 2010 – May 2012' },
    start: 2010,
    kind: 'drupal',
    highlights: {
      en: [
        'Deployments for eltiempo.com, Colombia’s largest newspaper.',
        'Launched Portafolio and ALO Mujeres on Drupal 7 across a Linux server farm.',
        'Apache Ant deploy tasks from SVN; Redis, Varnish and Memcached to speed up legacy sites.',
      ],
      es: [
        'Despliegues para eltiempo.com, el periódico más grande de Colombia.',
        'Lancé Portafolio y ALO Mujeres en Drupal 7 sobre una granja de servidores Linux.',
        'Tareas de despliegue con Apache Ant desde SVN; Redis, Varnish y Memcached para acelerar sitios heredados.',
      ],
    },
    tags: ['Drupal 6/7', 'Varnish', 'Redis', 'Apache Ant'],
  },
]

// category: contrib | client | oss
// shot: file name (no extension) in src/assets/sites/ — a screenshot of the live site
// cover: same, for a logo shown without the browser frame
// alt: what the shot or cover image shows, for screen readers
// post: slug of a blog post about the project; the card and its popup link to it
export const projects = [
  // ---- Drupal.org contributions
  {
    title: 'Backup and Migrate',
    category: 'contrib',
    year: 2025,
    role: { en: 'Co-maintainer', es: 'Co-mantenedor' },
    metric: { en: '121k sites', es: '121 mil sitios' },
    description: {
      en: 'Backs up and restores a Drupal site’s MySQL database, code and files, or migrates a site between environments. Supports compression, scheduled backups, Drush and optional encryption.',
      es: 'Respalda y restaura la base de datos MySQL, el código y los archivos de un sitio Drupal, o migra un sitio entre entornos. Admite compresión, respaldos programados, Drush y cifrado opcional.',
    },
    tags: ['Drupal', 'PHP', 'MySQL', 'Migration', 'DevOps', 'Security'],
    url: 'https://www.drupal.org/project/backup_migrate',
    cover: 'backup-migrate',
    alt: {
      en: 'Backup and Migrate logo: a yellow dump truck carrying a large blue Drupal drop',
      es: 'Logo de Backup and Migrate: un camión volquete amarillo que carga una gran gota azul de Drupal',
    },
  },
  {
    title: 'Antibot',
    category: 'contrib',
    year: 2024,
    role: { en: 'Contributor', es: 'Contribuidor' },
    metric: { en: '73.9k sites', es: '73,9 mil sitios' },
    description: {
      en: 'Extremely lightweight module that stops robotic form submissions with JavaScript checks that run invisibly to real visitors.',
      es: 'Módulo muy liviano que bloquea los envíos automatizados de formularios con verificaciones en JavaScript invisibles para los visitantes reales.',
    },
    tags: ['Drupal', 'PHP', 'JavaScript', 'Security'],
    url: 'https://www.drupal.org/project/antibot',
    cover: 'antibot',
    alt: {
      en: 'Antibot logo: a white robot crossed out by a red prohibition sign on a blue background',
      es: 'Logo de Antibot: un robot blanco tachado con una señal roja de prohibido sobre fondo azul',
    },
  },
  {
    title: 'Domain Access',
    category: 'contrib',
    year: 2025,
    role: { en: 'Co-maintainer', es: 'Co-mantenedor' },
    metric: { en: '13.3k sites', es: '13,3 mil sitios' },
    description: {
      en: 'Suite of modules for running a group of affiliated sites from one Drupal installation and a single shared database. Version 3 moves domain config overrides to core’s Config Collections and adds path-prefix domains.',
      es: 'Conjunto de módulos para administrar un grupo de sitios afiliados desde una sola instalación de Drupal y una única base de datos compartida. La versión 3 lleva las configuraciones por dominio a las Config Collections del núcleo y agrega dominios por prefijo de ruta.',
    },
    tags: ['Drupal', 'PHP', 'Multi-domain'],
    url: 'https://www.drupal.org/project/domain',
    cover: 'domain',
    alt: {
      en: 'Domain Access logo: a globe inside a blue Drupal drop',
      es: 'Logo de Domain Access: un globo terráqueo dentro de una gota azul de Drupal',
    },
  },
  {
    title: 'jQuery Deprecated Functions',
    category: 'contrib',
    year: 2025,
    role: { en: 'Author', es: 'Autor' },
    metric: { en: '4.1k sites', es: '4,1 mil sitios' },
    description: {
      en: 'Brings back deprecated jQuery helpers ($.trim, $.isFunction, $.camelCase…) so legacy Drupal code keeps working during jQuery 4 upgrades.',
      es: 'Recupera funciones obsoletas de jQuery ($.trim, $.isFunction, $.camelCase…) para que el código heredado de Drupal siga funcionando al actualizar a jQuery 4.',
    },
    tags: ['Drupal', 'JavaScript', 'jQuery'],
    url: 'https://www.drupal.org/project/jquery_deprecated_functions',
    post: 'jquery-deprecated-functions',
    cover: 'jquery-deprecated',
    alt: {
      en: 'jQuery Deprecated logo: the jQuery wordmark with the word “Deprecated” on a paper texture',
      es: 'Logo de jQuery Deprecated: el logotipo de jQuery con la palabra “Deprecated” sobre textura de papel',
    },
  },
  {
    title: 'Media Thumbnails SVG',
    category: 'contrib',
    year: 2025,
    role: { en: 'Maintainer', es: 'Mantenedor' },
    metric: { en: '2.2k sites', es: '2,2 mil sitios' },
    description: {
      en: 'Generates media entity thumbnails for SVG files via the Media Thumbnails framework, so SVGs show up properly in Views and media displays.',
      es: 'Genera miniaturas de entidades de medios para archivos SVG mediante el framework Media Thumbnails, para que los SVG se muestren bien en Views y en las visualizaciones de medios.',
    },
    tags: ['Drupal', 'PHP', 'Media'],
    url: 'https://www.drupal.org/project/media_thumbnails_svg',
    cover: 'media-thumbnails-svg',
    alt: {
      en: 'Media Thumbnails SVG logo: a red and blue file icon labelled “SVG Thumbnail”',
      es: 'Logo de Media Thumbnails SVG: un icono de archivo rojo y azul con el texto “SVG Thumbnail”',
    },
  },
  {
    title: 'Media Entity Link',
    category: 'contrib',
    year: 2025,
    role: { en: 'Co-maintainer', es: 'Co-mantenedor' },
    metric: { en: '1.7k sites', es: '1,7 mil sitios' },
    description: {
      en: 'Adds a “Link” media type and source plugin, so internal or external URLs can be managed as media, browsed in the Media Library and used in any media view.',
      es: 'Agrega un tipo de medio y un plugin de origen “Link”, para gestionar URL internas o externas como medios, explorarlas en la Biblioteca de medios y usarlas en cualquier vista de medios.',
    },
    tags: ['Drupal', 'PHP', 'Media'],
    url: 'https://www.drupal.org/project/media_entity_link',
    cover: 'media-entity-link',
    alt: {
      en: 'Media Entity Link logo: a chain-link icon next to a media icon, with the Pivale and Axelerant logos and the Drupal drop',
      es: 'Logo de Media Entity Link: un icono de enlace junto a un icono de medios, con los logos de Pivale y Axelerant y la gota de Drupal',
    },
  },
  {
    title: 'Fluidproject UI Options',
    category: 'contrib',
    year: 2018,
    role: { en: 'Maintainer', es: 'Mantenedor' },
    metric: { en: '274 sites', es: '274 sitios' },
    description: {
      en: 'Accessibility preferences panel that lets visitors change font size, line height, contrast and link style — remembered across visits.',
      es: 'Panel de preferencias de accesibilidad que permite a los visitantes cambiar el tamaño de letra, el interlineado, el contraste y el estilo de los enlaces, y lo recuerda entre visitas.',
    },
    tags: ['Drupal', 'Accessibility', 'JavaScript', 'WCAG'],
    url: 'https://www.drupal.org/project/fluidui',
    post: 'fluidui-accessibility-preferences',
    cover: 'fluidproject-ui-options',
    alt: {
      en: 'Fluidproject UI Options logo: a white wheelchair accessibility symbol on a yellow background',
      es: 'Logo de Fluidproject UI Options: el símbolo blanco de accesibilidad en silla de ruedas sobre fondo amarillo',
    },
  },
  {
    title: 'Date Timepicker',
    category: 'contrib',
    year: 2021,
    role: { en: 'Maintainer', es: 'Mantenedor' },
    metric: { en: '274 sites', es: '274 sitios' },
    description: {
      en: 'Adds popular jQuery time picker plugins to any DateTime field widget, with configurable options per field.',
      es: 'Agrega populares plugins de jQuery para seleccionar la hora a cualquier widget de campo DateTime, con opciones configurables por campo.',
    },
    tags: ['Drupal', 'JavaScript', 'jQuery', 'Forms'],
    url: 'https://www.drupal.org/project/timepicker',
    cover: 'date-timepicker',
    alt: {
      en: 'Date Timepicker logo: a blue Drupal drop outline next to a blue dot',
      es: 'Logo de Date Timepicker: el contorno de una gota azul de Drupal junto a un punto azul',
    },
  },
  {
    title: 'Languages Dropdown (Bootstrap)',
    category: 'contrib',
    year: 2021,
    role: { en: 'Maintainer', es: 'Mantenedor' },
    metric: { en: '218 sites', es: '218 sitios' },
    description: {
      en: 'Extended core language switcher block rendered as a Bootstrap dropdown with flags — a Drupal 10/11 successor to D7 Bootstrap Languages.',
      es: 'Bloque extendido del selector de idioma del core, mostrado como un menú desplegable de Bootstrap con banderas; el sucesor para Drupal 10/11 de Bootstrap Languages de D7.',
    },
    tags: ['Drupal', 'Bootstrap', 'Multilingual'],
    url: 'https://www.drupal.org/project/languages_dropdown',
    cover: 'languages-dropdown',
    alt: {
      en: 'Languages Dropdown logo: the Drupal drop next to a blue translation icon',
      es: 'Logo de Languages Dropdown: la gota de Drupal junto a un icono azul de traducción',
    },
  },
  {
    title: 'Google Calendar Service',
    category: 'contrib',
    year: 2023,
    role: { en: 'Co-maintainer', es: 'Co-mantenedor' },
    metric: { en: '150 sites', es: '150 sitios' },
    description: {
      en: 'Two-way sync between Drupal and Google Calendar through a Google service account: imports events for a date range or all at once, and pushes events created in Drupal back to the calendar.',
      es: 'Sincronización bidireccional entre Drupal y Google Calendar mediante una cuenta de servicio de Google: importa los eventos de un rango de fechas o todos a la vez, y envía al calendario los eventos creados en Drupal.',
    },
    tags: ['Drupal', 'PHP', 'REST'],
    url: 'https://www.drupal.org/project/google_calendar_service',
    cover: 'google-calendar-service',
    alt: {
      en: 'Google Calendar Service logo: the Drupal drop next to a blue calendar icon',
      es: 'Logo de Google Calendar Service: la gota de Drupal junto a un icono azul de calendario',
    },
  },
  {
    title: 'SShop',
    category: 'contrib',
    year: 2022,
    role: { en: 'Maintainer', es: 'Mantenedor' },
    metric: { en: '105 sites', es: '105 sitios' },
    description: {
      en: 'Drupal Commerce-ready theme by OPTASY. Moved the build from Gulp to Dart Sass and shipped SASS/JS optimizations.',
      es: 'Theme de OPTASY listo para Drupal Commerce. Migré su compilación de Gulp a Dart Sass y apliqué optimizaciones de SASS y JS.',
    },
    tags: ['Drupal', 'Theme', 'SASS', 'Commerce'],
    url: 'https://www.drupal.org/project/sshop',
    cover: 'sshop',
    alt: {
      en: 'SShop logo: the Drupal drop next to a blue dollar-sign icon',
      es: 'Logo de SShop: la gota de Drupal junto a un icono azul con el signo de dólar',
    },
  },
  {
    title: 'Radios to Slider',
    category: 'contrib',
    year: 2022,
    role: { en: 'Maintainer', es: 'Mantenedor' },
    metric: { en: '88 sites', es: '88 sitios' },
    description: {
      en: 'Widget that renders list field options — including entity references — as a draggable radios slider.',
      es: 'Widget que muestra las opciones de los campos de lista, incluidas las referencias a entidades, como un deslizador de botones de opción.',
    },
    tags: ['Drupal', 'JavaScript', 'Forms'],
    url: 'https://www.drupal.org/project/radiostoslider',
    cover: 'radios-to-slider',
    alt: {
      en: 'Radios to Slider logo: the Drupal drop next to a blue slider icon',
      es: 'Logo de Radios to Slider: la gota de Drupal junto a un icono azul de deslizador',
    },
  },
  {
    title: 'jQCloud',
    category: 'contrib',
    year: 2022,
    role: { en: 'Maintainer', es: 'Mantenedor' },
    metric: { en: '20 sites', es: '20 sitios' },
    description: {
      en: 'Displays taxonomy terms as a word cloud using the jQCloud library.',
      es: 'Muestra los términos de taxonomía como una nube de palabras usando la librería jQCloud.',
    },
    tags: ['Drupal', 'JavaScript', 'Taxonomy'],
    url: 'https://www.drupal.org/project/jqcloud',
    cover: 'jqcloud',
    alt: {
      en: 'jQCloud logo: the Drupal drop next to a blue cloud icon marked “JQ”',
      es: 'Logo de jQCloud: la gota de Drupal junto a un icono azul de nube con las letras “JQ”',
    },
  },
  {
    title: 'Gutenberg AI Tools',
    category: 'contrib',
    year: 2024,
    role: { en: 'Author', es: 'Autor' },
    metric: { en: 'AI', es: 'IA' },
    description: {
      en: 'An AI block for the Gutenberg editor in Drupal, written in React/JSX: ask any AI engine a question and the answer lands right in your content.',
      es: 'Un bloque de IA para el editor Gutenberg en Drupal, escrito en React/JSX: haz una pregunta a cualquier motor de IA y la respuesta aparece directamente en tu contenido.',
    },
    tags: ['Drupal', 'React', 'AI', 'Gutenberg'],
    url: 'https://www.drupal.org/project/gutenberg_ai_tools',
    post: 'gutenberg-ai-tools',
    cover: 'gutenberg-ai-tools',
    alt: {
      en: 'Gutenberg AI Tools logo: an ornate black “G” tile joined to a circuit-board chip marked “AI”',
      es: 'Logo de Gutenberg AI Tools: una “G” negra ornamentada unida a un chip de circuito con las letras “AI”',
    },
  },

  // ---- Client sites
  {
    title: 'Court House Regular',
    category: 'client',
    shot: 'courthouseregular',
    alt: {
      en: 'Court House Regular home page: a courthouse logo, a grey menu bar and a box inviting visitors to find appearance attorneys and local counsel',
      es: 'Página de inicio de Court House Regular: un logo de un juzgado, una barra de menú gris y un recuadro que invita a buscar abogados de comparecencia y asesores locales',
    },
    year: 2025,
    role: { en: 'Lead developer', es: 'Desarrollador principal' },
    metric: 'D7 → D11',
    description: {
      en: 'Multi-domain Drupal 11 platform (courthouseregular.com + findlawyerbycourthouse.com) where law firms post court appearance assignments for local attorneys. Migrated from Drupal 7 using the core and contrib migration modules. Features Domain Access, Organic Groups and subscription tiers. Set up GitHub Actions (CI/CD) to deploy the changes to an external server.',
      es: 'Plataforma multidominio en Drupal 11 (courthouseregular.com + findlawyerbycourthouse.com) donde los bufetes publican asignaciones de comparecencia ante tribunales para abogados locales. Migrada desde Drupal 7 con los módulos de migración del núcleo y contribuidos. Incluye Domain Access, Organic Groups y niveles de suscripción. Configuré GitHub Actions (CI/CD) para desplegar los cambios en un servidor externo.',
    },
    tags: ['Drupal', 'Migration', 'Multi-domain', 'PHP', 'GitHub Actions', 'AI', 'Claude Code'],
    url: 'https://www.courthouseregular.com',
    repo: 'https://github.com/danrod96-new/court-house-regular-drupal11',
    post: 'courthouseregular-drupal-7-to-11',
  },
  {
    title: 'Camerise Studio',
    category: 'client',
    shot: 'camerise',
    alt: {
      en: 'Camerise Studio home page: the colourful Camerise logo, a menu and a purple banner reading “Create & Discover Educational Resources for FSL/FLA” above a resource search form',
      es: 'Página de inicio de Camerise Studio: el logo colorido de Camerise, un menú y un banner morado con el texto “Create & Discover Educational Resources for FSL/FLA” sobre un formulario de búsqueda de recursos',
    },
    year: 2024,
    role: { en: 'Developer', es: 'Desarrollador' },
    metric: 'WP → D10',
    description: {
      en: 'Bilingual platform where French as a second language (FSL/FLA) educators create and share teaching resources. Helped migrate it from WordPress to Drupal 10 with the core migration tools and the Migrate Plus and Migration Tools modules, writing YAML migrations that import the taxonomy terms and content nodes from CSV files exported from WordPress.',
      es: 'Plataforma bilingüe donde docentes de francés como segunda lengua (FSL/FLA) crean y comparten recursos educativos. Ayudé a migrarla de WordPress a Drupal 10 con las herramientas de migración del núcleo y los módulos Migrate Plus y Migration Tools, escribiendo migraciones en YAML que importan los términos de taxonomía y los nodos de contenido desde archivos CSV exportados de WordPress.',
    },
    tags: ['Drupal', 'WordPress', 'Migration', 'Migrate Plus', 'PHP', 'YAML'],
    url: 'https://studio.camerisefsl.ca/',
  },
  {
    title: 'Association of Justice Counsel',
    category: 'client',
    shot: 'ajc',
    alt: {
      en: 'Association of Justice Counsel home page: the bilingual AJC-AJJ logo, a menu and the headline “AJC Advocates for You” beside a blue list of sections',
      es: 'Página de inicio de la Association of Justice Counsel: el logo bilingüe AJC-AJJ, un menú y el titular “AJC Advocates for You” junto a una lista azul de secciones',
    },
    year: 2025,
    role: { en: 'Full stack developer', es: 'Desarrollador full stack' },
    metric: { en: 'Launch', es: 'Lanzamiento' },
    description: {
      en: 'Helped launch the new site; refactored the representation intake form with client conditional rules and fixed email formatting and the deployment workflow.',
      es: 'Ayudé a lanzar el nuevo sitio: refactoricé el formulario de admisión de representación con las reglas condicionales del cliente y corregí el formato de los correos y el flujo de despliegue.',
    },
    tags: ['Drupal', 'Webform', 'Front-end', 'GitLab CI/CD'],
    url: 'https://www.ajc-ajj.ca/',
  },
  {
    title: 'Canadian Association of Optometrists',
    category: 'client',
    shot: 'opto',
    alt: {
      en: 'Canadian Association of Optometrists home page: the bilingual logo, a menu and a slideshow banner with eye-care tips over a photo',
      es: 'Página de inicio de la Canadian Association of Optometrists: el logo bilingüe, un menú y un carrusel con consejos de salud visual sobre una foto',
    },
    year: 2019,
    role: { en: 'Lead developer', es: 'Desarrollador principal' },
    metric: { en: 'Built from scratch', es: 'Construido desde cero' },
    description: {
      en: 'Built opto.ca on Drupal 8 with a Bootstrap 5 sub-theme and custom modules for the Eye Health Library and Find a Doc; later added a Wicket API student registration workflow.',
      es: 'Construí opto.ca en Drupal 8 con un subtema Bootstrap 5 y módulos personalizados para Eye Health Library y Find a Doc; después agregué un flujo de registro de estudiantes con la API de Wicket.',
    },
    tags: ['Drupal', 'Bootstrap', 'REST', 'PHP', 'GitLab CI/CD'],
    url: 'https://opto.ca/',
  },
  {
    title: 'Vision at Work',
    category: 'client',
    shot: 'visionatwork',
    alt: {
      en: 'Vision at Work home page: the green logo, a menu and a slideshow of a worker in a hard hat inside a mining tunnel',
      es: 'Página de inicio de Vision at Work: el logo verde, un menú y un carrusel con un trabajador con casco dentro de un túnel minero',
    },
    year: 2023,
    role: { en: 'Developer', es: 'Desarrollador' },
    metric: { en: 'CAO campaign', es: 'Campaña de la CAO' },
    description: {
      en: 'Drupal 10 site for a Canadian Association of Optometrists campaign: Bootstrap 5 sub-theme, informative pages, a catalog of glasses for people with vision impairment and the Find a Doc tool (Wicket AI integration).',
      es: 'Sitio en Drupal 10 para una campaña de la Canadian Association of Optometrists: subtema Bootstrap 5, páginas informativas, un catálogo de gafas para personas con discapacidad visual y la herramienta Find a Doc (integración con Wicket AI).',
    },
    tags: ['Drupal', 'Bootstrap', 'REST', 'AI', 'GitLab CI/CD'],
    url: 'https://visionatwork.ca/',
  },
  {
    title: 'Don’t Lose Sight',
    category: 'client',
    shot: 'dontlosesight',
    alt: {
      en: 'Don’t Lose Sight home page: the campaign logo and the headline “Vision Care Benefits: The Case for Modern Coverage to Today’s Vision Care”',
      es: 'Página de inicio de Don’t Lose Sight: el logo de la campaña y el titular “Vision Care Benefits: The Case for Modern Coverage to Today’s Vision Care”',
    },
    year: 2023,
    role: { en: 'Developer', es: 'Desarrollador' },
    metric: { en: 'Information hub', es: 'Centro de información' },
    description: {
      en: 'Drupal site for the CAO “Don’t lose sight” campaign: Bootstrap 5 sub-theme, reusable Paragraphs components (CTA boxes, content cards, image, button, text and media sections) and Elasticsearch indexing for the Information Hub.',
      es: 'Sitio en Drupal para la campaña “Don’t lose sight” de la CAO: subtema Bootstrap 5, componentes reutilizables con Paragraphs (cajas CTA, tarjetas de contenido, imagen, botón, secciones de texto y multimedia) e indexación con Elasticsearch para el Information Hub.',
    },
    tags: ['Drupal', 'Bootstrap', 'Elasticsearch', 'Search API', 'Multilingual', 'GitLab CI/CD'],
    url: 'https://dontlosesight.ca/',
  },
  {
    title: 'Canadian Agricultural Human Resource Council',
    category: 'client',
    shot: 'cahrc',
    alt: {
      en: 'Canadian Agricultural Human Resource Council home page: the CAHRC-CCRHA logo, a menu and the headline “Growing the AgriWorkforce” next to two farmers in a wheat field',
      es: 'Página de inicio del Canadian Agricultural Human Resource Council: el logo CAHRC-CCRHA, un menú y el titular “Growing the AgriWorkforce” junto a dos agricultores en un campo de trigo',
    },
    year: 2020,
    role: { en: 'Developer', es: 'Desarrollador' },
    metric: { en: 'Bilingual refactor', es: 'Rediseño bilingüe' },
    description: {
      en: 'Refactored the CAHRC website on Drupal 9: Bootstrap 5 sub-theme, reusable Paragraphs components (CTA boxes, content cards, image, button, text and media sections) for the informative pages, and English/French localization.',
      es: 'Rediseñé el sitio del CAHRC en Drupal 9: subtema Bootstrap 5, componentes reutilizables con Paragraphs (cajas CTA, tarjetas de contenido, imagen, botón, secciones de texto y multimedia) para las páginas informativas, y localización en inglés y francés.',
    },
    tags: ['Drupal', 'Bootstrap', 'Multilingual', 'Bilingual'],
    url: 'https://cahrc-ccrha.ca/',
  },
  {
    title: 'GiveGreen',
    category: 'client',
    shot: 'givegreen',
    alt: {
      en: 'GiveGreen home page: the green logo, a menu and the headline “There’s change in numbers” beside a family with a child on a bicycle',
      es: 'Página de inicio de GiveGreen: el logo verde, un menú y el titular “There’s change in numbers” junto a una familia con una niña en bicicleta',
    },
    year: 2022,
    role: { en: 'Developer', es: 'Desarrollador' },
    metric: { en: 'Payments', es: 'Pagos' },
    description: {
      en: 'Custom cheque/wire payment gateway for a donation platform on Drupal Commerce 2 (Drupal 10), combining custom PHP with a new Vue.js module.',
      es: 'Pasarela de pago personalizada para cheques y transferencias en una plataforma de donaciones sobre Drupal Commerce 2 (Drupal 10), combinando PHP personalizado con un nuevo módulo en Vue.js.',
    },
    tags: ['Drupal', 'Commerce', 'Vue.js', 'Payments'],
    url: 'https://www.givegreen.com/',
  },
  {
    title: 'McCarthy Tétrault',
    category: 'client',
    shot: 'mccarthy',
    alt: {
      en: 'McCarthy Tétrault home page: the firm’s logo, a menu, the headline “Delivering strategic and innovative legal and business solutions” and a row of news cards',
      es: 'Página de inicio de McCarthy Tétrault: el logo de la firma, un menú, el titular “Delivering strategic and innovative legal and business solutions” y una fila de noticias',
    },
    year: 2021,
    role: { en: 'Developer', es: 'Desarrollador' },
    metric: { en: 'Google Maps', es: 'Google Maps' },
    description: {
      en: 'Interactive map for the law firm: a Node.js script pulls coordinates and customer data from a Google Sheet, and JavaScript/HTML draws them as markers with the Google Maps API.',
      es: 'Mapa interactivo para la firma de abogados: un script en Node.js toma las coordenadas y los datos de clientes de una hoja de cálculo de Google, y JavaScript/HTML los dibuja como marcadores con la API de Google Maps.',
    },
    tags: ['JavaScript', 'Node.js', 'Google Maps', 'REST'],
    url: 'https://www.mccarthy.ca/en',
  },
  {
    title: 'Kirkor Architects',
    category: 'client',
    shot: 'kirkor',
    alt: {
      en: 'Kirkor Architects home page: the orange Kirkor logo above a full-width rendering of terraced residential buildings by the water',
      es: 'Página de inicio de Kirkor Architects: el logo naranja de Kirkor sobre una ilustración a todo el ancho de edificios residenciales escalonados junto al agua',
    },
    year: 2025,
    role: { en: 'Developer', es: 'Desarrollador' },
    metric: 'WordPress',
    description: {
      en: 'Maintenance for an architecture firm’s WordPress site on Pantheon: plugin and security updates plus styling and theming changes.',
      es: 'Mantenimiento del sitio WordPress de una firma de arquitectura en Pantheon: actualizaciones de plugins y de seguridad, y cambios de estilo y theming.',
    },
    tags: ['WordPress', 'PHP', 'CSS', 'Pantheon'],
    url: 'https://kirkorarchitects.com/',
  },
  {
    title: 'Choose Canada Organic',
    category: 'client',
    shot: 'choosecanadaorganic',
    alt: {
      en: 'Choose Canada Organic home page: the headline “Soil is the Foundation of Organic” over hands holding soil with a seedling, and three photo links below',
      es: 'Página de inicio de Choose Canada Organic: el titular “Soil is the Foundation of Organic” sobre unas manos con tierra y un brote, y tres enlaces con fotos debajo',
    },
    year: 2025,
    role: { en: 'Developer', es: 'Desarrollador' },
    metric: 'WordPress',
    description: {
      en: 'Maintenance for the choosecanadaorganic.ca WordPress site: plugin and security updates plus styling and theming changes.',
      es: 'Mantenimiento del sitio WordPress choosecanadaorganic.ca: actualizaciones de plugins y de seguridad, y cambios de estilo y theming.',
    },
    tags: ['WordPress', 'PHP', 'CSS'],
    url: 'https://choosecanadaorganic.ca/',
  },
  {
    title: 'Coaching Association of Canada',
    category: 'client',
    shot: 'coach',
    alt: {
      en: 'Coaching Association of Canada home page: the coach.ca logo, a menu and red and grey tiles such as “Become a coach” with photos of coaches and athletes',
      es: 'Página de inicio de la Coaching Association of Canada: el logo de coach.ca, un menú y recuadros rojos y grises como “Become a coach” con fotos de entrenadores y atletas',
    },
    year: 2025,
    role: { en: 'Developer', es: 'Desarrollador' },
    metric: { en: 'Search', es: 'Búsqueda' },
    description: {
      en: 'Fixed global search on coach.ca: exclusion rules plus a hook implementation that keeps English and French results apart.',
      es: 'Corregí la búsqueda global de coach.ca: reglas de exclusión y una implementación de hook que separa los resultados en inglés y en francés.',
    },
    tags: ['Drupal', 'Search API', 'Multilingual'],
    url: 'https://www.coach.ca/',
  },
  {
    title: { en: 'Beechwood Cemetery Donations', es: 'Donaciones de Beechwood Cemetery' },
    category: 'client',
    shot: 'beechwood',
    alt: {
      en: 'Beechwood home page: the Beechwood logo, a menu and the banner “Welcome to Beechwood Funeral, Cemetery and Cremation Services” over a hall with flags',
      es: 'Página de inicio de Beechwood: el logo de Beechwood, un menú y el banner “Welcome to Beechwood Funeral, Cemetery and Cremation Services” sobre una sala con banderas',
    },
    year: 2020,
    role: { en: 'Developer', es: 'Desarrollador' },
    metric: 'Stripe',
    description: {
      en: 'Custom Drupal 8 donation gateway built on the Drupal Commerce 2 API with Stripe.',
      es: 'Pasarela de donaciones personalizada en Drupal 8, construida sobre la API de Drupal Commerce 2 con Stripe.',
    },
    tags: ['Drupal', 'Commerce', 'Stripe', 'Payments'],
    url: 'https://beechwoodottawa.ca/en/donation',
  },
  {
    title: 'CNIB',
    category: 'client',
    shot: 'cnib',
    alt: {
      en: 'CNIB home page: the CNIB logo, a menu with yellow buttons and the banner “Bright futures start here!” showing a CNIB staff member with a young woman',
      es: 'Página de inicio de CNIB: el logo de CNIB, un menú con botones amarillos y el banner “Bright futures start here!” con una persona del CNIB y una joven',
    },
    year: 2018,
    role: { en: 'Team developer', es: 'Desarrollador del equipo' },
    metric: 'WCAG AA',
    description: {
      en: 'Part of the team that built cnib.ca for the Canadian National Institute for the Blind, implementing UX and WCAG 2.0 AA improvements.',
      es: 'Parte del equipo que construyó cnib.ca para el Canadian National Institute for the Blind, implementando mejoras de UX y de accesibilidad WCAG 2.0 AA.',
    },
    tags: ['Drupal', 'Accessibility', 'WCAG', 'Twig'],
    url: 'https://www.cnib.ca/en',
  },
  {
    title: { en: 'uOttawa Faculty of Medicine', es: 'Facultad de Medicina de uOttawa' },
    category: 'client',
    shot: 'uottawa',
    alt: {
      en: 'uOttawa Faculty of Medicine home page: a burgundy panel reading “Faculty of Medicine” next to a smiling health-care worker in scrubs',
      es: 'Página de inicio de la Facultad de Medicina de uOttawa: un panel color vino con el texto “Faculty of Medicine” junto a una profesional de la salud sonriente con uniforme',
    },
    year: 2016,
    role: { en: 'Contract developer', es: 'Desarrollador contratista' },
    metric: { en: 'Bilingual', es: 'Bilingüe' },
    description: {
      en: 'Migrated legacy HTML4 sites to the university’s Drupal 7 platform, meeting AODA and WCAG 2.0 AA in English and French.',
      es: 'Migré sitios heredados en HTML4 a la plataforma Drupal 7 de la universidad, cumpliendo AODA y WCAG 2.0 AA en inglés y en francés.',
    },
    tags: ['Drupal', 'Migration', 'Accessibility', 'Multilingual'],
    url: 'https://www.uottawa.ca/faculty-medicine/',
  },
  {
    title: 'BluRadio',
    category: 'client',
    year: 2012,
    role: { en: 'Developer', es: 'Desarrollador' },
    metric: { en: 'Live radio', es: 'Radio en vivo' },
    description: {
      en: 'Drupal 7 site for a nationwide Colombian radio station, including an HTML5/jQuery live player that worked across Android, iOS and BlackBerry.',
      es: 'Sitio en Drupal 7 para una emisora de radio nacional colombiana, con un reproductor en vivo en HTML5/jQuery que funcionaba en Android, iOS y BlackBerry.',
    },
    tags: ['Drupal', 'JavaScript', 'HTML5'],
    url: 'https://www.bluradio.com/',
    shot: 'bluradio',
    alt: {
      en: 'BluRadio home page: the blue header with a live-radio button, news headlines with photos and the live player bar at the bottom',
      es: 'Página de inicio de BluRadio: el encabezado azul con un botón de radio en vivo, titulares con fotos y la barra del reproductor en vivo abajo',
    },
  },
  {
    title: 'Portafolio & ALO Mujeres',
    category: 'client',
    year: 2011,
    role: { en: 'Developer', es: 'Desarrollador' },
    metric: { en: 'High traffic', es: 'Alto tráfico' },
    description: {
      en: 'Launched both Drupal 7 portals for Casa Editorial El Tiempo and tuned them for heavy traffic across a Linux server farm.',
      es: 'Lancé ambos portales en Drupal 7 para la Casa Editorial El Tiempo y los optimicé para alto tráfico sobre una granja de servidores Linux.',
    },
    tags: ['Drupal', 'Performance', 'Varnish', 'Linux'],
    url: 'https://portafolio.co',
    shot: 'portafolio',
    alt: {
      en: 'Portafolio home page: the green Portafolio masthead, a ticker of exchange rates and business news headlines with photos',
      es: 'Página de inicio de Portafolio: el encabezado verde de Portafolio, una franja con tasas de cambio y titulares de noticias económicas con fotos',
    },
  },

  // ---- Open source / GitHub
  {
    title: 'galois-fields',
    category: 'oss',
    year: 2016,
    role: { en: 'Author', es: 'Autor' },
    metric: 'C · Scilab',
    description: {
      en: 'Scilab toolbox for arithmetic over finite fields GF(p) and GF(pⁿ): field construction, polynomial arithmetic, primitive and minimal polynomials. Started in 2016 and rewritten in 2026.',
      es: 'Toolbox de Scilab para aritmética en campos finitos GF(p) y GF(pⁿ): construcción de campos, aritmética de polinomios, polinomios primitivos y mínimos. Iniciado en 2016 y reescrito en 2026.',
    },
    tags: ['C', 'Scilab', 'Math'],
    repo: 'https://github.com/danrod96-new/galois-fields',
    atoms: 'https://atoms.scilab.org/toolboxes/galois_fields/',
    post: 'galois-fields-toolbox',
    shot: 'galois-fields',
    alt: {
      en: 'Scilab console running galois-fields: commands that divide elements of GF(7), catch a division-by-zero error and subtract polynomials, with their results',
      es: 'Consola de Scilab ejecutando galois-fields: comandos que dividen elementos de GF(7), capturan un error de división por cero y restan polinomios, con sus resultados',
    },
    window: { en: 'Scilab console', es: 'Consola de Scilab' },
  },
  {
    title: 'php-patch-check',
    category: 'oss',
    year: 2026,
    role: { en: 'Author', es: 'Autor' },
    metric: { en: 'Security', es: 'Seguridad' },
    description: {
      en: 'Read-only tools that confirm whether your PHP installations are patched against the October 2026 critical RCE advisory — no exploit payloads, just clear answers.',
      es: 'Herramientas de solo lectura que confirman si tus instalaciones de PHP tienen el parche contra la vulnerabilidad crítica de RCE de octubre de 2026, sin exploits, solo respuestas claras.',
    },
    tags: ['C', 'PHP', 'Security', 'DevOps'],
    repo: 'https://github.com/danrod96-new/php-patch-check',
  },
  {
    title: 'Drupal Headless React Demo',
    category: 'oss',
    year: 2024,
    role: { en: 'Author', es: 'Autor' },
    metric: { en: 'Decoupled', es: 'Desacoplado' },
    description: {
      en: 'Decoupled Drupal backend with a React front-end consuming its API.',
      es: 'Backend de Drupal desacoplado con un frontend en React que consume su API.',
    },
    tags: ['React', 'Drupal', 'JavaScript', 'REST'],
    repo: 'https://github.com/danrod96/Drupal-Headless-React-Demo',
  },
  {
    title: 'Bootstrap 5 Languages',
    category: 'oss',
    year: 2025,
    role: { en: 'Maintainer (fork)', es: 'Mantenedor (fork)' },
    metric: 'Bootstrap 5',
    description: {
      en: 'Language labels and flag icons for Bootstrap 5 — the library behind Languages Dropdown.',
      es: 'Etiquetas de idioma e íconos de banderas para Bootstrap 5: la librería detrás de Languages Dropdown.',
    },
    tags: ['Bootstrap', 'CSS', 'Multilingual'],
    repo: 'https://github.com/danrod96-new/bootstrap5-languages',
  },
  {
    title: 'Drupal 6 → 7 SSO',
    category: 'oss',
    year: 2017,
    role: { en: 'Author', es: 'Autor' },
    metric: 'SSO',
    description: {
      en: 'Set of modules that enable single sign-on between Drupal 6 and Drupal 7 sites during a migration.',
      es: 'Conjunto de módulos que habilitan el inicio de sesión único (SSO) entre sitios Drupal 6 y Drupal 7 durante una migración.',
    },
    tags: ['Drupal', 'PHP', 'SSO', 'Migration'],
    repo: 'https://github.com/danrod96/Drupal6-to-Drupal7-migration',
  },
]

// Filter buttons in the Work section; contrib modules have their own section.
export const categories = ['all', 'client', 'oss']

export const skills = [
  { group: { en: 'Drupal & CMS', es: 'Drupal y CMS' }, items: ['Drupal', 'Commerce', 'Twig', 'Migration', 'Multilingual', 'Search API', 'Webform', 'Gutenberg', 'WordPress', 'WxT'] },
  { group: 'Front-end', items: ['React', 'JavaScript', 'Vue.js', 'jQuery', 'HTML5', 'CSS', 'SASS', 'Bootstrap'] },
  { group: { en: 'Back-end & APIs', es: 'Back-end y APIs' }, items: ['PHP', 'Node.js', 'REST', 'SOAP', 'MySQL', 'Payments', 'Stripe', 'SSO', 'Solr', 'Elasticsearch'] },
  { group: { en: 'AI tools', es: 'Herramientas de IA' }, items: ['AI', 'Claude Code', 'ChatGPT', 'OpenCode'] },
  { group: { en: 'Quality & Accessibility', es: 'Calidad y accesibilidad' }, items: ['Accessibility', 'WCAG', 'AODA', 'PHPUnit', 'Selenium', 'QA'] },
  { group: { en: 'DevOps & Linux', es: 'DevOps y Linux' }, items: ['Linux', 'DevOps', 'Bash', 'GitLab CI/CD', 'GitHub Actions', 'AWS', 'Pantheon', 'Acquia', 'Varnish', 'NGINX', 'Security'] },
  { group: { en: 'Also', es: 'Otros' }, items: ['C', 'Scilab', 'Math', 'Golang'] },
]

export const events = [
  { year: 2015, name: 'DrupalCon Latin America' },
  { year: 2018, name: 'DrupalCamp Ottawa' },
  { year: 2018, name: 'Drupal North Montréal' },
  { year: 2024, name: { en: 'DrupalCamp Ottawa — AI for Drupal', es: 'DrupalCamp Ottawa — IA para Drupal' } },
]

export const education = {
  degree: { en: 'Bachelor of Computer Science', es: 'Ingeniería en Ciencias de la Computación' },
  school: 'Universidad Industrial de Santander, Colombia',
  period: '2002 – 2009',
  cert: 'IELTS General — C1 (2020)',
}

// Articles published on other sites, listed under the blog newest first (in any order here). Titles stay in the
// language they were written in (lang). An optional `image` (a file in public/blog/, with alt text) tops the card.
export const publications = [
  {
    title: 'WordPress vs Drupal for Healthcare Websites: Which is the Right Choice?',
    url: 'https://optasy.com/blog/wordpress-vs-drupal-healthcare-websites-which-right-choice',
    site: 'OPTASY',
    date: '2025-08-05',
    lang: 'en',
    summary: {
      en: 'Comparing WordPress and Drupal for healthcare sites on security and HIPAA compliance, cost, scalability, EHR integrations and editing, with a framework for choosing between them.',
      es: 'Comparación de WordPress y Drupal para sitios de salud en seguridad y cumplimiento de HIPAA, costo, escalabilidad, integraciones con historias clínicas y edición, con un marco para elegir entre ambos.',
    },
    tags: ['Drupal', 'WordPress', 'Security'],
    image: {
      src: '/blog/wordpress-vs-drupal-healthcare.webp',
      alt: {
        en: 'A healthcare professional in a white coat with a stethoscope looks at a laptop in a bright office',
        es: 'Una persona profesional de la salud, con bata blanca y estetoscopio, mira un portátil en una oficina luminosa',
      },
    },
  },
  {
    title: 'How to Use the Paragraphs Module for Healthcare Websites',
    url: 'https://optasy.com/blog/how-use-paragraphs-module-healthcare-websites',
    site: 'OPTASY',
    date: '2024-07-08',
    lang: 'en',
    summary: {
      en: 'Setting up Drupal’s Paragraphs module to build reusable page components for healthcare sites, with examples of the sections they usually need.',
      es: 'Cómo configurar el módulo Paragraphs de Drupal para crear componentes de página reutilizables en sitios de salud, con ejemplos de las secciones que suelen necesitar.',
    },
    tags: ['Drupal'],
    image: {
      src: '/blog/drupal-paragraphs-healthcare.webp',
      alt: {
        en: 'Hands of a person in a white coat typing on a laptop, next to a clipboard and pen on a white desk',
        es: 'Manos de una persona con bata blanca que escribe en un portátil, junto a un portapapeles y un bolígrafo sobre un escritorio blanco',
      },
    },
  },
  {
    title: 'Best Drupal Modules for Government Websites',
    url: 'https://optasy.com/blog/best-drupal-modules-government-websites',
    site: 'OPTASY',
    date: '2024-06-19',
    lang: 'en',
    summary: {
      en: 'Drupal distributions and contributed modules that help government websites meet accessibility, security and compliance requirements.',
      es: 'Distribuciones y módulos contribuidos de Drupal que ayudan a los sitios de gobierno a cumplir requisitos de accesibilidad, seguridad y normativa.',
    },
    tags: ['Drupal', 'Accessibility', 'Security'],
    image: {
      src: '/blog/drupal-government.webp',
      alt: {
        en: 'Stone façade of a neoclassical government building with a triangular pediment and tall columns, seen from below',
        es: 'Fachada de piedra de un edificio gubernamental neoclásico, con frontón triangular y columnas altas, vista desde abajo',
      },
    },
  },
  {
    title: 'Migrating from other CMS to Drupal: A Step-by-Step Guide for 2024',
    url: 'https://optasy.com/blog/migrating-other-cms-drupal-step-step-guide-2024',
    site: 'OPTASY',
    date: '2024-06-12',
    lang: 'en',
    summary: {
      en: 'A seven-step guide to moving WordPress or static HTML sites to Drupal 10 with the migrate modules.',
      es: 'Una guía de siete pasos para migrar sitios WordPress o HTML estático a Drupal 10 con los módulos de migración.',
    },
    tags: ['Drupal', 'Migration', 'WordPress'],
    image: {
      src: '/blog/migrating-to-drupal.webp',
      alt: {
        en: 'An arrow carved into a white concrete wall, pointing to the word “Drupal” in blue',
        es: 'Una flecha tallada en una pared de concreto blanco que apunta a la palabra “Drupal” en azul',
      },
    },
  },
  {
    title: 'Best Drupal Modules for Higher Education Websites',
    url: 'https://optasy.com/blog/best-drupal-modules-higher-education-websites',
    site: 'OPTASY',
    date: '2024-06-04',
    lang: 'en',
    summary: {
      en: 'Drupal modules for universities and colleges, including Group, H5P and Quiz, for courses and interactive learning content.',
      es: 'Módulos de Drupal para universidades, como Group, H5P y Quiz, para cursos y contenido de aprendizaje interactivo.',
    },
    tags: ['Drupal'],
    image: {
      src: '/blog/drupal-higher-education.webp',
      alt: {
        en: 'Smiling students with backpacks walking out of a campus building',
        es: 'Estudiantes sonrientes con mochilas salen de un edificio del campus',
      },
    },
  },
  {
    title: 'Enhance Drupal Code Quality with GitLab CI',
    url: 'https://optasy.com/blog/enhance-drupal-code-quality-gitlab-ci',
    site: 'OPTASY',
    date: '2024-01-26',
    lang: 'en',
    summary: {
      en: 'Adding Drupal.org’s GitLab CI template to a contributed module, using Date Timepicker as the example, and reading the pipeline’s test and linting results.',
      es: 'Cómo añadir la plantilla de GitLab CI de Drupal.org a un módulo contribuido, con Date Timepicker como ejemplo, y leer los resultados de pruebas y linting del pipeline.',
    },
    tags: ['Drupal', 'GitLab CI/CD'],
    image: {
      src: '/blog/drupal-gitlab-ci.webp',
      alt: {
        en: 'The Drupal logo, a blue drop with a face, next to the GitLab CI/CD logo',
        es: 'El logo de Drupal, una gota azul con cara, junto al logo de GitLab CI/CD',
      },
    },
  },
  {
    title: 'A Summary of AI Tools Available in the Drupal Ecosystem',
    url: 'https://optasy.com/blog/summary-ai-tools-available-drupal-ecosystem',
    site: 'OPTASY',
    date: '2023-12-20',
    lang: 'en',
    summary: {
      en: 'An overview of AI tools and their Drupal integrations, such as Augmentor AI and AI Interpolator, with a closer look at the OpenAI module and its features.',
      es: 'Un panorama de las herramientas de IA y sus integraciones con Drupal, como Augmentor AI y AI Interpolator, con una mirada más detallada al módulo OpenAI y sus funciones.',
    },
    tags: ['Drupal', 'AI'],
    image: {
      src: '/blog/drupal-ai-tools.webp',
      alt: {
        en: 'A web of glowing blue lines of light over a city at night',
        es: 'Una red de líneas de luz azul brillante sobre una ciudad de noche',
      },
    },
  },
  {
    title: '12 Steps to Install Drupal WxT',
    url: 'https://optasy.com/blog/12-steps-install-drupal-wxt',
    site: 'OPTASY',
    date: '2023-11-05',
    lang: 'en',
    summary: {
      en: 'A step-by-step install of Drupal WxT, the Government of Canada’s Drupal distribution, from prerequisites and database setup with Composer and Drush to theming and post-install tasks.',
      es: 'Instalación paso a paso de Drupal WxT, la distribución Drupal del Gobierno de Canadá, desde los requisitos y la base de datos con Composer y Drush hasta el tema y las tareas posteriores.',
    },
    tags: ['Drupal', 'WxT'],
    image: {
      src: '/blog/drupal-wxt.webp',
      alt: {
        en: 'Drupal WxT project home page: the black WxT logo next to an introduction to the distribution, with Learn More and Releases buttons',
        es: 'Página de inicio del proyecto Drupal WxT: el logo negro de WxT junto a una introducción a la distribución, con los botones Learn More y Releases',
      },
    },
  },
  {
    title: '12 Steps to Migrate Your Drupal Website to Another Host',
    url: 'https://optasy.com/blog/12-steps-migrate-your-drupal-website-another-host',
    site: 'OPTASY',
    date: '2023-07-22',
    lang: 'en',
    summary: {
      en: 'Moving a Drupal site to a new host in twelve steps, from backups, files and the database to settings.php, testing, the DNS switch and monitoring afterwards.',
      es: 'Cómo mover un sitio Drupal a otro hosting en doce pasos, desde las copias de seguridad, los archivos y la base de datos hasta settings.php, las pruebas, el cambio de DNS y el monitoreo posterior.',
    },
    tags: ['Drupal', 'Migration'],
    image: {
      src: '/blog/drupal-host-migration.webp',
      alt: {
        en: 'A dim server room overlaid with line icons of a cloud, a database, a server and devices, joined by lines',
        es: 'Una sala de servidores con poca luz y, encima, iconos de una nube, una base de datos, un servidor y dispositivos unidos por líneas',
      },
    },
  },
  {
    title: 'Key Steps to Migrating from WebSphere to Drupal10',
    url: 'https://optasy.com/blog/key-steps-migrating-websphere-drupal10',
    site: 'OPTASY',
    date: '2023-05-24',
    lang: 'en',
    summary: {
      en: 'Six steps for moving a site from WebSphere to Drupal 10: planning, mapping and importing content, theming, replacing custom features with modules, training and testing, and launch.',
      es: 'Seis pasos para llevar un sitio de WebSphere a Drupal 10: planificación, mapeo e importación del contenido, diseño del tema, reemplazo de funciones a medida con módulos, capacitación y pruebas, y lanzamiento.',
    },
    tags: ['Drupal', 'Migration', 'WebSphere'],
    image: {
      src: '/blog/websphere-to-drupal.webp',
      alt: {
        en: 'Drupal logo: a white drop with a smiling face inside a blue circle',
        es: 'Logo de Drupal: una gota blanca con cara sonriente dentro de un círculo azul',
      },
    },
  },
  {
    title: 'Navigating the Digital Era: Overcoming Legacy Systems with Drupal',
    url: 'https://optasy.com/blog/navigating-digital-era-overcoming-legacy-systems-drupal',
    site: 'OPTASY',
    date: '2023-11-26',
    lang: 'en',
    summary: {
      en: 'What counts as a legacy system, the scaling, security and compatibility problems they cause for government websites, and how Drupal can replace them.',
      es: 'Qué es un sistema heredado, los problemas de escalabilidad, seguridad y compatibilidad que causa en los sitios de gobierno, y cómo Drupal puede reemplazarlo.',
    },
    tags: ['Drupal', 'Migration', 'Security'],
    image: {
      src: '/blog/drupal-legacy-systems.webp',
      alt: {
        en: 'The Drupal logo on a white 3D tile with rounded corners, floating over a blue background',
        es: 'El logo de Drupal en una pieza blanca 3D de esquinas redondeadas que flota sobre un fondo azul',
      },
    },
  },
  {
    title: 'How SEO Helps Your Website Grow',
    url: 'https://optasy.com/blog/how-seo-helps-your-website-grow',
    site: 'OPTASY',
    date: '2023-02-14',
    lang: 'en',
    summary: {
      en: 'An introduction to search engine optimization: what it does for a website, plus the basics of keyword research, content optimization and link building.',
      es: 'Una introducción a la optimización para buscadores: qué aporta a un sitio web y las bases de la investigación de palabras clave, la optimización de contenido y la creación de enlaces.',
    },
    tags: ['SEO'],
    image: {
      src: '/blog/seo-website-growth.webp',
      alt: {
        en: 'Three wooden letter tiles stacked on a table, spelling “SEO”',
        es: 'Tres fichas de madera con letras, apiladas sobre una mesa, que forman la palabra “SEO”',
      },
    },
  },
  {
    title: 'Why Do You Need Drupal Website Maintenance?',
    url: 'https://optasy.com/blog/why-do-you-need-drupal-website-maintenance',
    site: 'OPTASY',
    date: '2022-08-09',
    lang: 'en',
    summary: {
      en: 'Why Drupal sites need regular maintenance: security updates, bug fixes, new features and SEO, and the signs that a site is overdue for it.',
      es: 'Por qué los sitios Drupal necesitan mantenimiento periódico: actualizaciones de seguridad, corrección de errores, funciones nuevas y SEO, y las señales de que un sitio ya lo necesita.',
    },
    tags: ['Drupal', 'Security', 'SEO'],
    image: {
      src: '/blog/drupal-maintenance.webp',
      alt: {
        en: 'A hand using a small screwdriver on the exposed circuit board of an electronic device',
        es: 'Una mano usa un destornillador pequeño en la placa de circuitos expuesta de un aparato electrónico',
      },
    },
  },
  {
    title: 'How to Migrate to Drupal 9',
    url: 'https://optasy.com/blog/how-migrate-drupal-9',
    site: 'OPTASY',
    date: '2022-07-07',
    lang: 'en',
    summary: {
      en: 'Preparing a Drupal 8 site for Drupal 9: updating core and contributed modules, removing deprecated code, and tools such as Upgrade Status and Upgrade Rector.',
      es: 'Cómo preparar un sitio Drupal 8 para Drupal 9: actualizar el core y los módulos contribuidos, quitar código obsoleto y usar herramientas como Upgrade Status y Upgrade Rector.',
    },
    tags: ['Drupal', 'Migration'],
    image: {
      src: '/blog/migrate-drupal-9.webp',
      alt: {
        en: 'Pink birds flying in a V formation across a pale sky',
        es: 'Aves rosadas que vuelan en formación de V por un cielo claro',
      },
    },
  },
  {
    title: 'Drupal 10 New Features and How to Prepare Your Migration',
    url: 'https://optasy.com/blog/drupal-10-new-features-and-how-prepare-your-migration',
    site: 'OPTASY',
    date: '2022-05-25',
    lang: 'en',
    summary: {
      en: 'A look ahead at Drupal 10, written before its release: Symfony 6, CKEditor 5, the end of jQuery UI in core, platform requirements and how to get a site ready.',
      es: 'Un adelanto de Drupal 10, escrito antes de su lanzamiento: Symfony 6, CKEditor 5, la salida de jQuery UI del core, los requisitos de plataforma y cómo preparar un sitio.',
    },
    tags: ['Drupal', 'Migration', 'PHP'],
    image: {
      src: '/blog/drupal-10-migration.webp',
      alt: {
        en: 'The Drupal logo in shiny gold on a black background',
        es: 'El logo de Drupal en dorado brillante sobre un fondo negro',
      },
    },
  },
  {
    title: 'Advanced Drupal Troubleshooting Techniques',
    url: 'https://optasy.com/blog/advanced-drupal-troubleshooting-techniques',
    site: 'OPTASY',
    date: '2024-08-29',
    lang: 'en',
    summary: {
      en: 'Tracking down Drupal errors with Drush, Devel, database logs and Xdebug, then memory profiling and strace or tcpdump for white screens in production.',
      es: 'Cómo encontrar errores en Drupal con Drush, Devel, los registros de la base de datos y Xdebug, y luego con perfiles de memoria y strace o tcpdump para pantallas en blanco en producción.',
    },
    tags: ['Drupal', 'Linux'],
    image: {
      src: '/blog/drupal-troubleshooting.webp',
      alt: {
        en: 'Five people gathered around a computer screen in a dim office, one of them pointing at it',
        es: 'Cinco personas reunidas frente a la pantalla de un computador en una oficina con poca luz; una de ellas la señala',
      },
    },
  },
  {
    title: 'PHPUnit Testing for your Drupal modules',
    url: 'https://optasy.com/blog/phpunit-testing-your-drupal-modules',
    site: 'OPTASY',
    date: '2024-05-01',
    lang: 'en',
    summary: {
      en: 'Installing PHPUnit with drupal/core-dev and writing functional tests, including form submissions, for a contributed Drupal module.',
      es: 'Cómo instalar PHPUnit con drupal/core-dev y escribir pruebas funcionales, incluido el envío de formularios, para un módulo contribuido de Drupal.',
    },
    tags: ['Drupal', 'PHPUnit', 'QA'],
    image: {
      src: '/blog/phpunit-drupal.webp',
      alt: {
        en: 'PHPUnit logo: a purple puzzle-like piece joined to the name by a dotted line',
        es: 'Logo de PHPUnit: una pieza morada, similar a la de un rompecabezas, unida al nombre por una línea punteada',
      },
    },
  },
  {
    title: 'Embracing Evolution: Unpacking New Features of Drupal 10.2',
    url: 'https://optasy.com/blog/embracing-evolution-unpacking-new-features-drupal-10-2',
    site: 'OPTASY',
    date: '2024-01-08',
    lang: 'en',
    summary: {
      en: 'What Drupal 10.2 brought: Single Directory Components, PHP attributes, file name sanitization, a reworked Field UI and media revisions.',
      es: 'Lo que trajo Drupal 10.2: Single Directory Components, atributos de PHP, limpieza de nombres de archivo, una nueva interfaz de campos y revisiones de medios.',
    },
    tags: ['Drupal'],
    image: {
      src: '/blog/drupal-10-2.webp',
      alt: {
        en: 'Illustration of a code editor window with a smiling white drop on a blue icon, surrounded by leaves, clouds and gears',
        es: 'Ilustración de una ventana de editor de código con una gota blanca sonriente en un icono azul, rodeada de hojas, nubes y engranajes',
      },
    },
  },
  {
    title: 'Top Drupal Debugging Techniques',
    url: 'https://optasy.com/blog/top-drupal-debugging-techniques',
    site: 'OPTASY',
    date: '2023-01-16',
    lang: 'en',
    summary: {
      en: 'A short tour of the main ways to debug Drupal: Devel, Xdebug, the logging system and Drupal Console.',
      es: 'Un recorrido corto por las principales formas de depurar Drupal: Devel, Xdebug, el sistema de registros y Drupal Console.',
    },
    tags: ['Drupal'],
    image: {
      src: '/blog/drupal-debugging.webp',
      alt: {
        en: 'A laptop showing a code editor on a wooden desk, with a person’s hands beside it',
        es: 'Un portátil que muestra un editor de código sobre un escritorio de madera, con las manos de una persona al lado',
      },
    },
  },
  {
    title: 'Troubleshoot Your Website in 8 Easy Steps',
    url: 'https://optasy.com/blog/troubleshoot-your-website-8-easy-steps',
    site: 'OPTASY',
    date: '2023-01-11',
    lang: 'en',
    summary: {
      en: 'Eight general steps for fixing a misbehaving website, from checking the server and its logs to speed tests, broken links and uptime monitoring.',
      es: 'Ocho pasos generales para arreglar un sitio web con problemas, desde revisar el servidor y sus registros hasta pruebas de velocidad, enlaces rotos y monitoreo de disponibilidad.',
    },
    tags: ['QA'],
    image: {
      src: '/blog/website-troubleshooting.webp',
      alt: {
        en: 'Illustration of a hand using a wrench on a gear shown on a computer screen',
        es: 'Ilustración de una mano que usa una llave inglesa sobre un engranaje en la pantalla de un computador',
      },
    },
  },
]
