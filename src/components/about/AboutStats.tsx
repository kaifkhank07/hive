import NumberRoller from "../animation/NumberRoller";
import ScrollReveal from "../animation/ScrollReveal";

const stats = [
  { value: "10,000+", label: "students have lived at Hive" },
  { value: "19", label: "hostels and counting" },
  { value: "5", label: "cities across India" },
  { value: "2", label: "brands under Colstay" },
];

export default function AboutStats() {
  return (
    <section className="w-full border-y border-black bg-yellow py-10 sm:py-12 lg:py-14">
      <ScrollReveal stagger={0.08} delay={0.2} className="max-w-width mx-auto px-6 sm:px-8 lg:px-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={stat.label}>
              <NumberRoller
                value={stat.value}
                delay={index * 0.1}
                className="font-unbounded text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-black"
              />
              <p className="mt-1.5 sm:mt-2 text-[15px] sm:text-[17px] font-medium text-black/80">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
