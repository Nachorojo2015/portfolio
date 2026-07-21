import Image from "next/image";
import Link from "next/link";
import {
  FiMail,
  FiGithub,
  FiLinkedin,
  FiExternalLink,
  FiCode,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const projects = [
  {
    name: "Chat App",
    description:
      "Plataforma de chat en tiempo real con autenticación y manejo de roles, creación y eliminación de chats, edición de perfil y subida de archivos a la nube, con un diseño responsivo y moderno.",
    stack: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Pusher",
      "Cloudinary",
      "Auth.js",
    ],
    url: "https://chat-next-two.vercel.app",
    githubUrl: "https://github.com/Nachorojo2015/chat-next",
    cover: "/chat-next.png",
  },
  {
    name: "E-commerce",
    description:
      "Tienda online con carrito integrado, filtro de productos por categoría y autenticación de usuarios, con pasarela de pago integrada a Mercado Pago para compras online, en un diseño minimalista y moderno.",
    stack: [
      "Next.js 16.1.0",
      "Better Auth",
      "Mercado Pago",
      "Zustand",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    url: "https://ecommerce-online-mustaque.vercel.app",
    githubUrl: "https://github.com/Nachorojo2015/ecommerce-online-mustaque",
    cover: "/ecommerce-online-mustaqe.png",
  },
];

export default function Home() {
  return (
    <>
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-20 px-6 py-24">
        <header className="flex flex-col gap-4">
          <Image
            src="/profile-picture.png"
            alt="Ignacio Gomez"
            width={96}
            height={96}
            className="h-24 w-24 rounded-full object-cover"
          />
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-50">
            Ignacio Gomez
          </h1>
          <p className="text-lg text-neutral-400">Desarrollador Full Stack</p>
          <p className="text-neutral-400">
            Desarrollador web Full Stack con más de 4 años de experiencia.
            Enfocado en la construcción de aplicaciones modernas, escalables y
            orientadas a producto. Experiencia desarrollando proyectos reales y
            freelance.
          </p>
          <nav className="flex gap-4 text-sm text-neutral-500">
            <Link
              href="mailto:ignaciogomez_rodriguez@hotmail.com"
              className="flex items-center gap-1.5 hover:text-neutral-50"
            >
              <FiMail className="h-4 w-4" />
              Email
            </Link>
            <Link
              href="https://wa.me/5491127603533"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-neutral-50"
            >
              <FaWhatsapp className="h-4 w-4" />
              WhatsApp
            </Link>
            <Link
              href="https://github.com/Nachorojo2015"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-neutral-50"
            >
              <FiGithub className="h-4 w-4" />
              GitHub
            </Link>
            <Link
              href="https://www.linkedin.com/in/ignacio-gomez-523b03258/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-neutral-50"
            >
              <FiLinkedin className="h-4 w-4" />
              LinkedIn
            </Link>
          </nav>
        </header>

        <section className="flex flex-col gap-8">
          <h2 className="text-sm font-medium uppercase tracking-wide text-neutral-500">
            Proyectos
          </h2>
          <ul className="flex flex-col gap-10">
            {projects.map((project) => (
              <li key={project.url} className="flex flex-col gap-3">
                <Link
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block aspect-video overflow-hidden rounded-lg bg-neutral-900"
                >
                  <Image
                    src={project.cover}
                    alt={project.name}
                    fill
                    sizes="(min-width: 672px) 640px, 100vw"
                    className="object-cover transition-opacity group-hover:opacity-50"
                  />
                  <span className="absolute inset-0 flex items-center justify-center text-sm font-medium text-neutral-50 opacity-0 transition-opacity group-hover:opacity-100">
                    Visitar sitio
                  </span>
                </Link>
                <Link
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-medium text-neutral-50 hover:underline"
                >
                  {project.name}
                </Link>
                <p className="text-neutral-400">{project.description}</p>
                <p className="text-sm text-neutral-500">
                  {project.stack.join(" · ")}
                </p>
                <div className="flex gap-4 text-sm text-neutral-500">
                  <Link
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 hover:text-neutral-50"
                  >
                    <FiExternalLink className="h-4 w-4" />
                    Sitio web
                  </Link>
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 hover:text-neutral-50"
                  >
                    <FiCode className="h-4 w-4" />
                    Código
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer className="mx-auto w-full max-w-2xl px-6 py-8 text-center text-sm text-neutral-600">
        © {new Date().getFullYear()} Ignacio Gomez
      </footer>
    </>
  );
}
