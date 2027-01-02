import { stats } from "@content/stats";

export function NumbersSection() {
  return (
    <section className="numbers" id="numbers">
      <div className="container num-grid">
        {stats.map((stat) => (
          <div key={stat.label} className="num">
            <b data-count={stat.value} data-plus={stat.sign}>
              {stat.sign === "+" ? `+${stat.value}` : `${stat.value}%`}
            </b>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
