import Navigation from '@/components/layout/Navigation';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Experience from '@/components/sections/Experience';
import Projects from '@/components/sections/Projects';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import { reader } from '@/lib/keystatic';

export default async function Home() {
  const projectsData = await reader.collections.projects.all();
  const experienceData = await reader.collections.experience.all();
  const skillsData = await reader.collections.skills.all();

  const projects = projectsData.map((p) => ({
    id: p.slug,
    title: p.entry.title,
    subtitle: p.entry.subtitle,
    description: p.entry.description,
    image: p.entry.coverImage || '',
    metrics: p.entry.metrics.map((m) => ({
      value: m.value,
      label: m.label,
      color: m.color,
    })),
    technologies: [...p.entry.techStack],
    icon: p.entry.icon,
    projectDocument: p.entry.projectDocument,
    color: '#00F0FF', // Default fallback
  }));

  const experience = experienceData.map((e) => ({
    ...e.entry,
    metrics: e.entry.metrics.map(m => ({ ...m, trend: m.trend as 'up' | 'down' })) // Type casting for trend if needed, or update schema to use select
  }));

  // Sort experience by date manually or if slug contains date, otherwise it's file order
  // For now assuming file order or naming convention (e.g. 01-current, 02-prev)

  const skills = skillsData.map(s => s.entry);

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
        <Hero />
        <About />
        <Skills skillsData={skills} />
        <Experience experienceData={experience} />
        <Projects projects={projects} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
