export default function PageHeader({ title, subtitle, children }) {
  return (
    <div className="border-b border-brand-100 bg-white">
      <div className="container-page flex flex-col gap-3 py-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-brand-700">{subtitle}</p>}
        </div>
        {children}
      </div>
    </div>
  );
}
