import Section from "../components/Section";
import { projects } from "../data/portfolio";

export default function Projects() {
  return <Section title="Projects" items={projects} columns="md:grid-cols-2" />;
}
