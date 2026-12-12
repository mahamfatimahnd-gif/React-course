import Section from "../components/Section";
import { skills } from "../data/portfolio";

export default function Skills() {
  return <Section title="Technical Expertise" items={skills} columns="md:grid-cols-3" />;
}
