import * as React from "react"
import SiteLayout, { Arrow } from "../components/site-layout"
import { email, name, publications } from "../components/profile-data"

const experience = [
  ["KakaoBank · AI Research Engineer", "Jul 2022 – Present", "Developed methods for explainable retrieval, Korean banking benchmarks, and LLM evaluation. Designed and evaluated agent workflows and built anomaly detection models for multivariate sensor data."],
  ["Seerslab · Deep Learning Engineer", "Dec 2019 – Aug 2021", "Developed monocular 3D pose estimation for virtual try-on, browser-based AR, mobile face detection, and portrait segmentation."],
]

const education = [
  ["Hanyang University · Master of Engineering", "Sep 2023 – Aug 2025", "Department of Artificial Intelligence Systems. Thesis: Analysis of Semantic Representation in Text Embedding Models: A Proposal for an Evaluation Framework in the Korean Financial Domain."],
  ["University of Ulsan · Bachelor of Business Administration", "Mar 2011 – Feb 2018"],
]

function Timeline({ entries }) {
  return (
    <ul className="official-timeline">
      {entries.map(([title, date, description]) => (
        <li key={title}>
          <span className="official-date">{date}</span>
          <h3>{title}</h3>
          {description && <p>{description}</p>}
        </li>
      ))}
    </ul>
  )
}

export default function CV() {
  return (
    <SiteLayout pageTitle={`Curriculum vitae · ${name}`} description="Academic CV, publications, and research experience of Hyunkyu Kim." path="/about/" pageClass="official-cv">
      <div className="official-cv-heading">
        <div>
          <p className="official-eyebrow">Curriculum vitae</p>
          <h1>{name}</h1>
          <p>AI Research Engineer · KakaoBank Financial Technology Research Lab</p>
          <a href={`mailto:${email}`}>{email}</a>
        </div>
        <button className="official-button" type="button" onClick={() => window.print()}>Print / Save PDF <Arrow diagonal /></button>
      </div>

      <section aria-labelledby="cv-interests">
        <h2 id="cv-interests">Research interests</h2>
        <p>Reliable machine learning, model evaluation and interpretability, uncertainty calibration, and multimodal perception for embodied systems.</p>
      </section>
      <section aria-labelledby="cv-experience">
        <h2 id="cv-experience">Research &amp; engineering</h2>
        <Timeline entries={experience} />
      </section>
      <section aria-labelledby="cv-education">
        <h2 id="cv-education">Education</h2>
        <Timeline entries={education} />
      </section>
      <section aria-labelledby="cv-publications">
        <h2 id="cv-publications">Selected publications</h2>
        <ul className="official-timeline">
          {publications.map(({ title, authors, venue, links, note }) => (
            <li key={title}>
              <h3><a href={links[0][1]}>{title}</a></h3>
              <p>{authors} · {venue}{note && ` · ${note}`}</p>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="cv-honors">
        <h2 id="cv-honors">Honors &amp; awards</h2>
        <Timeline entries={[
          ["Best Paper Award for Master’s Thesis · Hanyang University", "2025"],
          ["Generalized Category Discovery · ICCV OOD-CV Workshop", "2023", "Second place, Self-Supervised track. Third place, ImageNet-1k track."],
          ["Second place · Hugging Face and Google JAX/Flax Community Week", "2021"],
          ["Second place · NIPA Open Source Contribution", "2019"],
        ]} />
      </section>
      <section aria-labelledby="cv-service">
        <h2 id="cv-service">Academic service &amp; teaching</h2>
        <Timeline entries={[
          ["Co-organizer · ACM ICAIF Workshop on Financial AI Security, Privacy and Safety", "2026"],
          ["AI for Good · International Telecommunication Union", "2026", "Co-developed an instruction-tuned financial embedding model for retrieval, semantic matching, and query filtering."],
          ["Technical Instructor · FastCampus and Zerobase", "2021 – 2022", "Taught deep learning and data science."],
          ["Part-time Lecturer · CHA University", "2019", "Taught Media and Big Data Programming I and II."],
          ["Data Science Content Developer · Data Science School", "2018 – 2019", "Developed code examples, exercises, and illustrations for data science courses."],
        ]} />
      </section>
      <section aria-labelledby="cv-patents">
        <h2 id="cv-patents">Patent applications</h2>
        <Timeline entries={[
          ["Listwise explanation of embedding rankings via semantic chunk grouping", "10-2026-0096501"],
          ["Text similarity determination using embedding models", "10-2026-0048680"],
          ["Training data construction for text embedding models", "10-2025-0129663"],
          ["Scoring deep learning models", "10-2025-0002204"],
          ["Service-specific evaluation of deep learning models", "10-2024-0197400"],
          ["Language-model-based knowledge base construction and response generation", "10-2024-0066842", "International publication WO2025244498A1."],
          ["Asset management service and server", "10-2024-0029568"],
          ["Anomaly detection using deep learning models", "10-2023-0069876"],
        ]} />
      </section>
      <section aria-labelledby="cv-open-source">
        <h2 id="cv-open-source">Selected open source</h2>
        <Timeline entries={[
          ["Putting NeRF on a Diet", "2021", "Contributed preprocessing and experiments for CLIP-guided few-shot neural radiance fields."],
          ["Keras Object Detection API", "2019", "Developed an API for training and deploying Keras object detection models."],
        ]} />
      </section>
    </SiteLayout>
  )
}
