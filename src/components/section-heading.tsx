type SectionHeadingProps = {
  title: string;
  subtitle: string;
};

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="text-center mb-12">
      <h2 className="font-headline text-5xl md:text-6xl text-primary">{title}</h2>
      <p className="text-md md:text-lg text-muted-foreground mt-2 tracking-wide uppercase">{subtitle}</p>
    </div>
  );
}
