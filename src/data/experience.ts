import type { Locale } from '../i18n/routing';

const en = {
  jobs: [
    {
      title: 'Freelance Software Developer',
      organization: 'Self-employed',
      dates: 'Sep 2025 - Present',
      details: [
        'Developed custom software solutions for various clients, from small games to custom web applications.',
      ],
      technologies: ' React, JavaScript, Node, C#, Unity',
    },
    {
      title: 'Back-end Developer',
      organization: 'Bahia Software',
      dates: 'Aug 2022 - Aug 2025',
      details: [
        'Developed specialized solutions for high-volume healthcare data.',
        'Built custom internal HR software used by several hospitals in northern Spain with Java and Spring.',
        'Developed Dockerized Python and pandas ETL solutions to process oncology patient data from medical centers into a common database.',
        'Developed and deployed a Spring Boot application for radiology management.',
        'Co-designed and developed ETL solutions for an international medical research project combining patient data from centers across Europe.',
      ],
      technologies: 'Python, pandas, Spring, Java, SQL, Oracle, PostgreSQL',
    },
    {
      title: 'Junior Developer',
      organization: 'NTT DATA',
      dates: 'Nov 2020 - Mar 2022',
      details: [
        'Progressed from an internship to a junior back-end developer role.',
        'Worked on RESTful APIs in a microservices architecture using AWS Lambda and Java.',
        'Developed a React progressive web app for a client, including a dedicated back end and an AWS-hosted server.',
      ],
      technologies: 'Java, Spring, React, JavaScript',
    },
  ],
  education: [
    {
      title: 'Video Games and VR Development',
      organization: 'EUSA University',
      dates: 'Oct 2025 - May 2026',
      description: 'Specialization in game development and virtual and augmented reality.',
    },
    {
      title: 'Multiplatform Application Development',
      organization: 'Maria Auxiliadora Salesianas School',
      dates: 'Sep 2020 - Jun 2022',
      description: '',
    },
  ],
  technologiesLabel: 'Technologies',
  skillsLabel: 'Skills',
  languagesLabel: 'Languages',
  languages: 'Spanish (native), English (fluent)',
};

const es: typeof en = {
  jobs: [
    {
      title: 'Desarrollador de software freelance',
      organization: 'Por cuenta Propia',
      dates: 'Sep 2025 - Ahora',
      details: [
        'Desarrollo de soluciones de software personalizadas para varios clientes, desde pequeños juegos hasta aplicaciones web a medida.',
      ],
      technologies: 'React, JavaScript, Node, C#, Unity',
    },
    {
      title: 'Desarrollador back-end',
      organization: 'Bahia Software',
      dates: 'Ago 2022 - ago 2025',
      details: [
        'Desarrollo de soluciones especializadas para grandes volúmenes de datos sanitarios.',
        'Desarrollo con Java y Spring de software interno de recursos humanos a medida, utilizado por varios hospitales del norte de España.',
        'Desarrollo de soluciones ETL con Python y pandas, desplegadas en contenedores Docker, para procesar datos de pacientes oncológicos de distintos centros médicos en una base de datos común.',
        'Desarrollo y despliegue de una aplicación Spring Boot para la gestión de radiología.',
        'Codiseño y desarrollo de soluciones ETL para un proyecto internacional de investigación médica que reúne datos de pacientes de centros de toda Europa.',
      ],
      technologies: 'Python, pandas, Spring, Java, SQL, Oracle, PostgreSQL',
    },
    {
      title: 'Desarrollador júnior',
      organization: 'NTT DATA',
      dates: 'Nov 2020 - mar 2022',
      details: [
        'Incorporación como becario y posterior paso a un puesto júnior de desarrollo back-end.',
        'Trabajo en API REST dentro de una arquitectura de microservicios con AWS Lambda y Java.',
        'Desarrollo de una aplicación web progresiva en React para un cliente, con back-end dedicado y servidor alojado en AWS.',
      ],
      technologies: 'Java, Spring, React, JavaScript',
    },
  ],
  education: [
    {
      title: 'Desarrollo de videojuegos y realidad virtual',
      organization: 'Universidad EUSA',
      dates: 'Oct 2025 - may 2026',
      description: 'Especialización en desarrollo de videojuegos y realidad virtual y aumentada.',
    },
    {
      title: 'Desarrollo de aplicaciones multiplataforma',
      organization: 'Colegio María Auxiliadora Salesianas',
      dates: 'Sept 2020 - jun 2022',
      description: '',
    },
  ],
  technologiesLabel: 'Tecnologías',
  skillsLabel: 'Habilidades',
  languagesLabel: 'Idiomas',
  languages: 'Español (nativo), inglés (fluido)',
};

export const experience: Record<Locale, typeof en> = { en, es };

export const skills = 'pandas, NumPy, Spring, Unity 6, C#, Godot, Python, Java, Git, React, Astro, JavaScript, SQL, ETL';