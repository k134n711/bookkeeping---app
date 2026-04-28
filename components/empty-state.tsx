export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <section className="card text-center">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{description}</p>
    </section>
  );
}
