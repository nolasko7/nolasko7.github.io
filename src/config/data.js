import courtixVideo from '../assets/Video Courtix.mp4';
import peluqueriaVideo from '../assets/TurnosPeluqueria.mp4';
import almacenVideo from '../assets/Mi Almacen.mp4';
import nasaVideo from '../assets/NasaCitax2026.mp4';

import courtixImg0 from '../assets/Courtix0.png';
import courtixImg1 from '../assets/Courtix1.png';
import courtixImg2 from '../assets/Courtix2.png';
import courtixImg3 from '../assets/Courtix3.png';
import courtixImg4 from '../assets/Courtix4.png';

import citaxImg0 from '../assets/Citax0.png';
import citaxImg1 from '../assets/Citax1.png';
import citaxImg2 from '../assets/Citax2.png';
import citaxImg3 from '../assets/Citax3.png';
import citaxImg4 from '../assets/Citax4.png';
import citaxImg5 from '../assets/Citax5.png';

import almacenImg0 from '../assets/Almacen0.png';
import almacenImg1 from '../assets/Almacen1.png';
import almacenImg2 from '../assets/Almacen2.png';
import almacenImg3 from '../assets/Almacen3.png';

import nasaGlobalNominee from '../assets/CertificadoNASAGlobalNominee.jpg';
import nasaCitaxMap from '../assets/NasaCitaxMap.png';
import nasaCitaxCalendar from '../assets/NasaCitaxCalendar.png';
import nasaCitaxAnomaly from '../assets/NasaCitaxAnomaly.png';
import nasaCitaxDocs from '../assets/NasaCitaxDocs.png';
import acortadorGrafana from '../assets/AcortadorGrafana.jpg';
import acortadorArch from '../assets/AcortadorArch.svg';
import acortadorApp from '../assets/AcortadorApp.jpg';
import googleCyberCert from '../assets/GoogleCybersecurityCert.png';
import googleCyberCertNew from '../assets/GoogleCybersecurityCertNew.png';
import awsSaaBadge from '../assets/AwsSaaC03Badge.png';

export const portfolioData = {
  es: {
    personalInfo: {
      name: "Valentin",
      role: "DevOps & Cloud · Software Developer",
      currentStatus: "Analista en Sistemas · Terminando Ingeniería en Sistemas · AWS Certified Solutions Architect",
      description: "Analista en Sistemas y AWS Certified Solutions Architect (SAA-C03) de Villa Mercedes, Argentina, enfocado en DevOps & Cloud. Construyo, despliego y opero proyectos en producción — Docker, Terraform, Kubernetes, GitHub Actions y Cloudflare — usados por clientes reales.",
      email: "valentin.nolasco123123@gmail.com", 
      github: "https://github.com/nolasko7", 
      linkedin: "https://www.linkedin.com/in/valentin-nolasco-987249374/", 
      whatsapp: "https://wa.me/5492657359495",
      cvDevOpsEsUrl: "/Valentin_Nolasco_CV_DevOps_Cloud_ES.pdf",
      cvDevOpsEnUrl: "/Valentin_Nolasco_CV_DevOps_Cloud_EN.pdf",
      cvDevOpsEsLabel: "DevOps & Cloud (ES)",
      cvDevOpsEnLabel: "DevOps & Cloud (EN)",
      downloadCvText: "Descargar_CV",
      cvButtonText: "CV",
      cvSelectTitle: "Seleccionar CV"
    },
    projects: [
      {
        title: "Plataforma Cloud-Native en Kubernetes con Terraform",
        images: [acortadorGrafana, acortadorArch, acortadorApp],
        type: "Infraestructura IaC · Kubernetes · Observabilidad",
        description: "Acortador de URLs (FastAPI, PostgreSQL, Redis y worker asíncrono) desplegado de cero con un solo terraform apply en dev y prod: HPA (2 a 6 pods en ~10s), StatefulSet con volumen persistente, observabilidad con Prometheus/Grafana e IaC de 21 recursos AWS (EKS, RDS, ElastiCache, ECR, SQS).",
        problemSolved: "Automatiza por completo el aprovisionamiento del cluster, la plataforma y la app sin pasos manuales, con auto-escalado por carga, recuperación ante caídas sin pérdida de clicks y pipeline CI E2E en GitHub Actions.",
        tags: ["Terraform", "Kubernetes", "Docker", "Prometheus", "Grafana", "GitHub Actions", "FastAPI", "Redis", "PostgreSQL"],
        link: "https://github.com/nolasko7/acortadorURL",
        github: "https://github.com/nolasko7/acortadorURL"
      },
      {
        title: "Sistema de Reservas de Cancha",
        video: courtixVideo,
        images: [courtixImg0, courtixImg1, courtixImg2, courtixImg3, courtixImg4],
        type: "Web app",
        description: "Plataforma integral de gestión deportiva. Digitaliza reservas y pagos de canchas, optimizando la administración de complejos deportivos reales.",
        problemSolved: "Digitaliza y agiliza el negocio automatizando reservas y pagos, minimizando la sobrecarga de comunicaciones a través de un dashboard de control centralizado.",
        tags: ["Node.js", "Express", "PostgreSQL", "React"],
        link: "https://github.com/nolasko7",
        github: "#"
      },
      {
        title: "Gestión de Turnos con Chatbot",
        video: peluqueriaVideo,
        images: [citaxImg0, citaxImg1, citaxImg2, citaxImg3, citaxImg4, citaxImg5],
        type: "Web + Bot (IA) · Infra en producción",
        description: "Sistema de turnos con bot de WhatsApp que usa una peluquería real. Me encargué de punta a punta: la app, los contenedores con Docker, el pipeline de CI/CD con GitHub Actions y Cloudflare.",
        problemSolved: "El negocio recibe turnos 24/7 sin intervención humana, y cada cambio llega a producción automáticamente a través del pipeline, sin deploys manuales ni caídas del servicio.",
        tags: ["Docker", "Github Actions", "Cloudflare", "CI/CD", "Node.js", "Next.js", "WhatsApp API", "PostgreSQL", "MySQL"],
        link: "https://github.com/nolasko7",
        github: "#"
      },
      {
        title: "App de Gestión de Stock",
        video: almacenVideo,
        videoClass: "object-contain",
        images: [almacenImg0, almacenImg1, almacenImg2, almacenImg3],
        type: "Mobile app en producción",
        description: "Aplicación móvil para control de inventario utilizada en comercios reales. Implementa escaneo con cámara para sincronizar stock físico con bases de datos en tiempo real.",
        problemSolved: "Agiliza el flujo de ventas e impide quiebres de stock sincronizando la lectura física de productos en el almacén directamente con la base de datos central.",
        tags: ["Dart", "Flutter", "MySQL", "Android Studio"],
        link: "https://github.com/nolasko7",
        github: "#"
      },
      {
        title: "NASA Space Apps Challenge",
        images: [nasaGlobalNominee, nasaCitaxMap, nasaCitaxCalendar, nasaCitaxAnomaly, nasaCitaxDocs],
        modalVideo: nasaVideo,
        type: "Nominado Global · Hackathon Internacional · 2025–2026",
        description: "Nominado Global (2026) en el hackathon más grande del mundo organizado por la NASA, ESA y otras agencias espaciales. También participé en 2025 desarrollando 'Will it rain', una solución para la predicción y visualización meteorológica.",
        problemSolved: "Desarrollo de una solución tecnológica grupal bajo presión de tiempo, enfocada en el trabajo colaborativo, la resolución de problemas complejos y la comunicación efectiva en un equipo internacional.",
        tags: ["Nominado Global", "NASA API", "Data Visualization", "Teamwork", "Problem Solving"],
        link: "https://nasaspaceappscitax.app/",
        github: "#"
      }
    ],
    skills: [
      { name: "AWS / EC2 / EKS / S3 / IAM / VPC / RDS / CloudFront / Route 53 / Terraform", subtitle: "Cloud (AWS)" },
      { name: "GitHub Actions / Jenkins / Pipelines / Secrets / Deploy automático", subtitle: "CI/CD" },
      { name: "Kubernetes / Docker / Docker Compose / Cloudflare / Prometheus / Grafana", subtitle: "Containers" },
      { name: "Node.js / Express / REST APIs / WebSockets", subtitle: "Backend APIs" },
      { name: "React / Next.js / Tailwind CSS", subtitle: "Frontend" },
      { name: "PostgreSQL / MySQL / SQL", subtitle: "Database" },
      { name: "Flutter / Dart / Android Studio", subtitle: "Mobile Development" },
      { name: "WhatsApp API / LLM", subtitle: "Automation" },
      { name: "Linux / Redes TCP/IP / SIEM / Análisis de Logs / TryHackMe / Google Cybersecurity", subtitle: "Security (DevSecOps)" }
    ],
    certifications: [
      {
        title: "AWS Certified Solutions Architect – Associate (SAA-C03)",
        issuer: "Amazon Web Services Training and Certification",
        date: "Diciembre 2026 – Diciembre 2029",
        status: "completed",
        image: awsSaaBadge,
        images: [awsSaaBadge],
        verifyUrl: "https://www.credly.com/badges/5278c8ea-8c9f-4cdf-b862-f00ff51fafc4/public_url",
        description: "Certificación oficial de AWS que valida el diseño de arquitecturas en la nube resilientes, seguras, de alto rendimiento y costo-eficientes: EC2, S3, VPC, IAM, RDS, CloudFront, Route 53 y el Well-Architected Framework."
      },
      {
        title: "Google Cybersecurity Professional Certificate (v.2)",
        issuer: "Coursera · Google",
        date: "Agosto 2026",
        status: "completed",
        image: googleCyberCertNew,
        images: [googleCyberCertNew, googleCyberCert],
        verifyUrl: "https://www.credly.com/go/rEaI6RrH",
        description: "Certificado profesional de 8 cursos que cubre fundamentos de ciberseguridad, gestión de riesgos, seguridad de redes, herramientas SIEM, detección de amenazas, scripting con Python y Linux, y respuesta ante incidentes según el framework NIST."
      },
      {
        title: "TryHackMe SOC Level 1",
        issuer: "TryHackMe",
        date: "2026",
        status: "discontinued",
        progress: 50,
        icon: "shield",
        verifyUrl: "https://tryhackme.com/p/nolasko7",
        description: "Avancé el 50% del path práctico de analista SOC (triage de alertas, análisis de logs, SIEM y respuesta ante incidentes) antes de reorientar mi carrera hacia DevOps / Cloud."
      }
    ],
    nav: {
      projects: "Proyectos",
      skills: "Habilidades",
      about: "Sobre Mí",
      contact: "Contacto",
      systemActive: "Sistema_Activo",
      close: "[ Cerrar ]",
      menu: "[ Menu ]"
    },
    hero: {
      loaded: "",
      availability: "Disponible para roles de DevOps / Cloud y desarrollo",
      titleHighlight: ["producto", "en", "producción"],
      title: "Del problema real al producto en producción.",
      talkButton: "Hablemos de tu proyecto"
    },
    sections: {
      projectsTitle: "Proyectos Destacados",
      problemSolved: "El Problema Resuelto",
      skillsTitle: "Habilidades Técnicas",
      aboutTitle: "Sobre Mí",
      aboutP1: "Soy Analista en Sistemas y desarrollador de software de Villa Mercedes, Argentina, actualmente terminando Ingeniería en Sistemas. Me especializo en construir productos que resuelven problemas reales: sistemas de turnos, automatizaciones con WhatsApp y aplicaciones móviles que la gente usa todos los días.",
      aboutP2: "Algunos de mis proyectos están en producción y los usan clientes reales. Eso me enseñó más que cualquier curso — a tomar decisiones bajo presión, a priorizar lo que funciona y a iterar rápido cuando algo falla.",
      aboutP3: "Hoy enfoco mi carrera en DevOps y Cloud: soy AWS Certified Solutions Architect – Associate (SAA-C03) y automatizo el build y deploy de mis proyectos con Docker y GitHub Actions. Mi base en ciberseguridad (Certificado de Google y labs de SOC en TryHackMe) me ayuda a pensar la infraestructura con seguridad desde el diseño: mínimo privilegio, monitoreo y análisis de logs.",
      aboutBadge: "DevOps · Cloud",
      certificationsTitle: "Certificaciones",
      certCompleted: "Completado",
      certInProgress: "En curso",
      certDiscontinued: "Discontinuado",
      aboutAvailability: "Disponible para posiciones remotas, proyectos freelance y roles de DevOps / Cloud.",
      expYears: "Años de Exp.",
      projectsCount: "Proyectos",
      contactTitle: "¿Listo para empezar?",
      contactSubtitle: "Hablemos ahora.",
      contactText: "Estoy disponible para proyectos freelance o unirme a un gran equipo. Escríbeme y charlemos.",
      footerRights: "Todos los derechos reservados.",
      footerDesigned: "Diseñado y desarrollado con dedicación."
    }
  },
  en: {
    personalInfo: {
      name: "Valentin",
      role: "DevOps & Cloud · AWS · Software Developer",
      currentStatus: "Systems Analyst · Finishing Systems Engineering · AWS Certified Solutions Architect",
      description: "Systems Analyst and AWS Certified Solutions Architect (SAA-C03) from Villa Mercedes, Argentina, focused on DevOps & Cloud. I build, deploy and operate production projects — Docker, Terraform, Kubernetes, GitHub Actions and Cloudflare — used by real clients.",
      email: "valentin.nolasco123123@gmail.com", 
      github: "https://github.com/nolasko7", 
      linkedin: "https://www.linkedin.com/in/valentin-nolasco-987249374/", 
      whatsapp: "https://wa.me/5492657359495",
      cvDevOpsEsUrl: "/Valentin_Nolasco_CV_DevOps_Cloud_ES.pdf",
      cvDevOpsEnUrl: "/Valentin_Nolasco_CV_DevOps_Cloud_EN.pdf",
      cvDevOpsEsLabel: "DevOps & Cloud (ES)",
      cvDevOpsEnLabel: "DevOps & Cloud (EN)",
      downloadCvText: "Download_CV",
      cvButtonText: "CV",
      cvSelectTitle: "Select CV"
    },
    projects: [
      {
        title: "Cloud-Native Platform on Kubernetes with Terraform",
        images: [acortadorGrafana, acortadorArch, acortadorApp],
        type: "IaC Infrastructure · Kubernetes · Observability",
        description: "URL shortener (FastAPI, PostgreSQL, Redis, and async worker) provisioned from scratch with a single terraform apply across dev and prod: HPA autoscaling (2 to 6 pods in ~10s), StatefulSet with persistent storage, Prometheus/Grafana observability, and AWS IaC for 21 resources (EKS, RDS, ElastiCache, ECR, SQS).",
        problemSolved: "Fully automates cluster, platform, and application provisioning with zero manual steps, load-driven autoscaling, self-healing with zero click loss, and a full E2E CI pipeline in GitHub Actions.",
        tags: ["Terraform", "Kubernetes", "Docker", "Prometheus", "Grafana", "GitHub Actions", "FastAPI", "Redis", "PostgreSQL"],
        link: "https://github.com/nolasko7/acortadorURL",
        github: "https://github.com/nolasko7/acortadorURL"
      },
      {
        title: "Court Reservation System",
        video: courtixVideo,
        images: [courtixImg0, courtixImg1, courtixImg2, courtixImg3, courtixImg4],
        type: "Web app",
        description: "Comprehensive sports management platform. Digitalizes court reservations and payments, optimizing the administration of real sports complexes.",
        problemSolved: "Digitalizes and speeds up the business by automating reservations and payments, minimizing communication overhead through a centralized control dashboard.",
        tags: ["Node.js", "Express", "PostgreSQL", "React"],
        link: "https://github.com/nolasko7",
        github: "#"
      },
      {
        title: "Appointment Management with Chatbot",
        video: peluqueriaVideo,
        images: [citaxImg0, citaxImg1, citaxImg2, citaxImg3, citaxImg4, citaxImg5],
        type: "Web + AI Bot · Infra in production",
        description: "Appointment system with a WhatsApp bot used by a real hair salon. I owned it end to end: the app, Docker containers, the CI/CD pipeline with GitHub Actions, and Cloudflare.",
        problemSolved: "The business takes bookings 24/7 with no human intervention, and every change reaches production automatically through the pipeline — no manual deploys, no downtime.",
        tags: ["Docker", "Github Actions", "Cloudflare", "CI/CD", "Node.js", "Next.js", "WhatsApp API", "PostgreSQL", "MySQL"],
        link: "https://github.com/nolasko7",
        github: "#"
      },
      {
        title: "Inventory Management App",
        video: almacenVideo,
        videoClass: "object-contain",
        images: [almacenImg0, almacenImg1, almacenImg2, almacenImg3],
        type: "Mobile app in production",
        description: "Mobile application for inventory control used in real retail stores. Implements camera scanning to synchronize physical stock with databases in real-time.",
        problemSolved: "Speeds up the sales flow and prevents stockouts by synchronizing physical product scanning in the warehouse directly with the central database.",
        tags: ["Dart", "Flutter", "MySQL", "Android Studio"],
        link: "https://github.com/nolasko7",
        github: "#"
      },
      {
        title: "NASA Space Apps Challenge",
        images: [nasaGlobalNominee, nasaCitaxMap, nasaCitaxCalendar, nasaCitaxAnomaly, nasaCitaxDocs],
        modalVideo: nasaVideo,
        type: "Global Nominee · International Hackathon · 2025–2026",
        description: "Global Nominee (2026) in the world's largest hackathon organized by NASA, ESA, and other space agencies. Also participated in 2025 developing 'Will it rain', a solution for weather prediction and visualization.",
        problemSolved: "Developed a group technological solution under time pressure, focusing on collaborative work, complex problem solving, and effective communication in an international team.",
        tags: ["Global Nominee", "NASA API", "Data Visualization", "Teamwork", "Problem Solving"],
        link: "https://nasaspaceappscitax.app/",
        github: "#"
      }
    ],
    skills: [
      { name: "AWS / EC2 / EKS / S3 / IAM / VPC / RDS / CloudFront / Route 53 / Terraform", subtitle: "Cloud (AWS)" },
      { name: "GitHub Actions / Jenkins / Pipelines / Secrets / Automated Deploy", subtitle: "CI/CD" },
      { name: "Kubernetes / Docker / Docker Compose / Cloudflare / Prometheus / Grafana", subtitle: "Containers" },
      { name: "Node.js / Express / REST APIs / WebSockets", subtitle: "Backend APIs" },
      { name: "React / Next.js / Tailwind CSS", subtitle: "Frontend" },
      { name: "PostgreSQL / MySQL / SQL", subtitle: "Database" },
      { name: "Flutter / Dart / Android Studio", subtitle: "Mobile Development" },
      { name: "WhatsApp API / LLM", subtitle: "Automation" },
      { name: "Linux / TCP/IP Networking / SIEM / Log Analysis / TryHackMe / Google Cybersecurity", subtitle: "Security (DevSecOps)" }
    ],
    certifications: [
      {
        title: "AWS Certified Solutions Architect – Associate (SAA-C03)",
        issuer: "Amazon Web Services Training and Certification",
        date: "December 2026 – December 2029",
        status: "completed",
        image: awsSaaBadge,
        images: [awsSaaBadge],
        verifyUrl: "https://www.credly.com/badges/5278c8ea-8c9f-4cdf-b862-f00ff51fafc4/public_url",
        description: "Official AWS certification validating the design of resilient, secure, high-performing and cost-optimized cloud architectures: EC2, S3, VPC, IAM, RDS, CloudFront, Route 53 and the Well-Architected Framework."
      },
      {
        title: "Google Cybersecurity Professional Certificate (v.2)",
        issuer: "Coursera · Google",
        date: "August 2026",
        status: "completed",
        image: googleCyberCertNew,
        images: [googleCyberCertNew, googleCyberCert],
        verifyUrl: "https://www.credly.com/go/rEaI6RrH",
        description: "An 8-course professional certificate covering cybersecurity fundamentals, risk management, network security, SIEM tools, threat detection, Python and Linux scripting, and incident response following the NIST framework."
      },
      {
        title: "TryHackMe SOC Level 1",
        issuer: "TryHackMe",
        date: "2026",
        status: "discontinued",
        progress: 50,
        icon: "shield",
        verifyUrl: "https://tryhackme.com/p/nolasko7",
        description: "Completed 50% of the hands-on SOC analyst path (alert triage, log analysis, SIEM and incident response) before refocusing my career on DevOps / Cloud."
      }
    ],
    nav: {
      projects: "Projects",
      skills: "Skills",
      about: "About Me",
      contact: "Contact",
      systemActive: "System_Active",
      close: "[ Close ]",
      menu: "[ Menu ]"
    },
    hero: {
      loaded: "loaded.",
      availability: "Available for DevOps / Cloud & development roles",
      titleHighlight: ["product", "in", "production"],
      title: "From real problem to product in production.",
      talkButton: "Let's talk about your project"
    },
    sections: {
      projectsTitle: "Featured Projects",
      problemSolved: "The Problem Solved",
      skillsTitle: "Technical Skills",
      aboutTitle: "About Me",
      aboutP1: "I am a Systems Analyst and Software Developer from Villa Mercedes, Argentina, currently finishing my Systems Engineering degree. I specialize in building products that solve real problems: appointment systems, WhatsApp automations, and mobile applications that people use every day.",
      aboutP2: "Some of my projects are in production and used by real clients. That taught me more than any course — how to make decisions under pressure, prioritize what works, and iterate fast when something fails.",
      aboutP3: "Today my career is focused on DevOps and Cloud: I am an AWS Certified Solutions Architect – Associate (SAA-C03) and I automate the build and deploy of my projects with Docker and GitHub Actions. My cybersecurity background (Google's Certificate and SOC labs on TryHackMe) helps me design infrastructure with security in mind: least privilege, monitoring and log analysis.",
      aboutBadge: "DevOps · Cloud",
      certificationsTitle: "Certifications",
      certCompleted: "Completed",
      certInProgress: "In progress",
      certDiscontinued: "Discontinued",
      aboutAvailability: "Available for remote positions, freelance projects, and DevOps / Cloud roles.",
      expYears: "Years Exp.",
      projectsCount: "Projects",
      contactTitle: "Ready to start?",
      contactSubtitle: "Let's talk now.",
      contactText: "I am available for freelance projects or to join a great team. Reach out and let's chat.",
      footerRights: "All rights reserved.",
      footerDesigned: "Designed and developed with dedication."
    }
  }
};

// Default exports to maintain compatibility just in case
export const personalInfo = portfolioData.es.personalInfo;
export const projects = portfolioData.es.projects;
export const skills = portfolioData.es.skills;