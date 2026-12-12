import Section from "../components/Section";
import { experience, education } from "../data/portfolio";

export default function Resume() {
  return (
    <>
      <Section title="Experience" items={experience} />
      <Section title="Education" items={education} columns="md:grid-cols-2" />
    </>
  );
}
