import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "RetailFlow | Data Engineering Case Study",
  description: "RetailFlow: an independent retail data engineering project using Python, SQL, Airflow, dbt and PostgreSQL.",
  alternates: { canonical: "/projects/retailflow" },
  openGraph: { title: "RetailFlow | Data Engineering Case Study", url: "/projects/retailflow", images: ["/retailflow-architecture.png"] },
};

export default function RetailFlow() {
  return (
    <main className="retailCase">
      <Link href="/#projects" className="retailBack">← Back to portfolio projects</Link>
      <p className="projectLabel">Independent data engineering project</p>
      <h1>RetailFlow</h1>
      <p className="projectSubtitle">End-to-End Retail Data Engineering Platform</p>
      <p>RetailFlow demonstrates how raw retail data can be transformed into reliable, analytics-ready information through automated pipelines, layered storage and repeatable quality checks.</p>
      <div className="retailMetrics">
        <div><strong>61</strong><span>Automated data quality checks</span></div>
        <div><strong>6</strong><span>Continuous integration jobs</span></div>
        <div><strong>3</strong><span>Data architecture layers</span></div>
      </div>
      <Image src="/retailflow-architecture.png" alt="Conceptual RetailFlow data architecture from Bronze through Silver to Gold" width={1600} height={900} className="retailDiagram" />
      <section><h2>Business problem</h2><p>Retail reporting depends on consistent, trustworthy transactional data. Fragmented inputs and inconsistent records can undermine operational reporting. RetailFlow explores a repeatable engineering approach to these challenges.</p></section>
      <section><h2>Architecture and implementation</h2><ul><li><strong>Bronze:</strong> ingest and retain raw source data.</li><li><strong>Silver:</strong> cleanse, standardise and validate records.</li><li><strong>Gold:</strong> build structured datasets for reporting and analytics.</li><li><strong>Orchestration:</strong> use Apache Airflow to coordinate pipeline tasks.</li><li><strong>Transformation:</strong> use SQL and dbt with PostgreSQL.</li></ul></section>
      <section><h2>Data quality and engineering reliability</h2><p>The project incorporates 61 automated data quality checks and six CI jobs. Docker supports reproducible environments, while automated validation supports the investigation of missing records, duplicates and inconsistent transformations.</p></section>
      <section><h2>Technology stack</h2><ul className="projectTechnologies">{["Python", "SQL", "PostgreSQL", "Apache Airflow", "dbt", "Docker", "GitHub Actions"].map(t => <li key={t}>{t}</li>)}</ul></section>
      <section><h2>Source code</h2><p>Explore the RetailFlow source code and project documentation on GitHub.</p><a className="retailBack" href="https://github.com/Vino11190/RetailFlow" target="_blank" rel="noopener noreferrer">RetailFlow repository ↗</a></section>
    </main>
  );
}
