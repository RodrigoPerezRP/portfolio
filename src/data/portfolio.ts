export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Tech Stack', href: '#tech-stack' },
  { label: 'Projects', href: '#projects' },
];

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/RodrigoPerezRP', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rodrigoperezzc/', icon: 'linkedin' },
];

export const techStack = [
  { name: 'HTML5', icon: 'html5', color: '#e34f26' },
  { name: 'CSS3', icon: 'css3', color: '#1572b6' },
  { name: 'JavaScript', icon: 'javascript', color: '#f7df1e' },
  { name: 'Tailwind CSS', icon: 'tailwindcss', color: '#38bdf8' },
  { name: 'Python', icon: 'python', color: '#3776ab' },
  { name: 'Django', icon: 'django', color: '#092e20' },
  { name: '.NET', icon: 'dotnet', color: '#512bd4' },
  { name: 'Angular', icon: 'angular', color: '#dd0031' },
  { name: 'PostgreSQL', icon: 'postgresql', color: '#4169e1' },
  { name: 'PHP', icon: 'php', color: '#777bb4' },
  { name: 'Flutter', icon: 'flutter', color: '#02569b' },
  { name: 'WordPress', icon: 'wordpress', color: '#21759b' },
];

const projectImages = (project: string, count: number, ext = 'png') =>
  Array.from({ length: count }, (_, index) => {
    const filename = String(index + 1).padStart(2, '0');

    return {
      src: `/assets/projects/${project}/${filename}.${ext}`,
      alt: `${project} preview ${index + 1}`,
    };
  });

export const projects = [
  {
    id: 'ecoverperu',
    title: 'EcoverPeru',
    description:
      'Landing page corporativa para Modulos Arequipa SAC, enfocada en presentar la propuesta de EcoverPeru con secciones claras, contenido comercial y una experiencia responsive para captar clientes.',
    stack: 'HTML, CSS, Wordpress, Php',
    codeUrl: 'https://ecoverperu.com/',
    thumbnail: '/assets/projects/ecoverperu/01.png',
    gallery: projectImages('ecoverperu', 5),
  },
  {
    id: 'modulare',
    title: 'Modulare',
    description:
      'Landing page para Modulos Arequipa SAC orientada a mostrar soluciones modulares, beneficios del servicio y llamadas a la accion dentro de una interfaz moderna y adaptable.',
    stack: 'HTML, CSS, Wordpress, Php',
    codeUrl: 'https://modulare.com.pe/',
    thumbnail: '/assets/projects/modulare/01.png',
    gallery: projectImages('modulare', 7),
  },
  {
    id: 'syscon',
    title: 'Syscon',
    description:
      'Aplicacion para gestionar poemas y versos, con herramientas para organizar contenido literario y la capacidad de generar poemas mediante inteligencia artificial.',
    stack: 'Flutter, Backend API, IA',
    codeUrl: 'https://github.com/RodrigoPerezRP/sys-con',
    thumbnail: '/assets/projects/syscon/01.jpg',
    gallery: projectImages('syscon', 11, 'jpg'),
  },
  {
    id: 'syspar',
    title: 'Syspar',
    description:
      'Aplicacion para gestionar partituras y apoyar a musicos en la organizacion, consulta y seguimiento de sus recursos musicales desde una interfaz practica.',
    stack: 'Flutter, Backend API',
    codeUrl: 'https://github.com/RodrigoPerezRP/parsys-frontend',
    thumbnail: '/assets/projects/syspar/01.png',
    gallery: projectImages('syspar', 6),
  },
  {
    id: 'igphp',
    title: 'Igphp',
    description:
      'Proyecto academico desarrollado en PHP durante mi etapa de estudiante, con registro, login, perfiles de usuario y una experiencia inspirada en redes sociales.',
    stack: 'PHP, MySQL, HTML, CSS, JavaScript',
    codeUrl: 'https://github.com/RodrigoPerezRP/Clone-Instagram-PHP',
    thumbnail: '/assets/projects/igphp/01.png',
    gallery: projectImages('igphp', 5),
  },
];
