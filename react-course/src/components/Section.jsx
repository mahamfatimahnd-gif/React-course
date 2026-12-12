import Card from "./Card";

export default function Section({ title, items, columns = "" }) {
  return (
    <section className="py-10">
      <h2 className="mb-6 text-2xl font-bold">{title}</h2>
      <div className={`grid gap-5 ${columns}`}>
        {items.map(([name, text, info]) => (
          <Card key={name} title={name} text={text} info={info} />
        ))}
      </div>
    </section>
  );
}
