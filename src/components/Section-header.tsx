export default function SectionHeader({ title }: { title: string }) {
  return (
    <div className="section-header-container">
      <span></span>
      <h1 className="section-header px-2 py-1 md:px-5 md:py-3">
        <span className="text-[0.8rem] md:text-[1rem] font-medium md:font-semibold">{title}</span>
      </h1>
      <span></span>
    </div>
  );
}
