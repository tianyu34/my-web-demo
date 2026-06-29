import { useEffect, useState } from "react";

type ResumeData = {
  profile: {
    name: string;
    title: string;
    location: string;
    email: string;
    phone: string;
    linkedin: string;
    summary: string;
  };
  experience: {
    role: string;
    company: string;
    date: string;
    highlights: string[];
  }[];
  education: {
    school: string;
    degree: string;
    date: string;
    details: string;
  }[];
  skills: string[];
  projects: {
    name: string;
    description: string;
    tech: string[];
  }[];
  references: string[];
};

function App() {
  const [data, setData] = useState<ResumeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [contactStatus, setContactStatus] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/resume")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (field: string, value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setContactStatus("提交中...");
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formState)
    });
    const result = await response.json();
    setContactStatus(
      result.success ? "发送成功，谢谢！" : result.error || "提交失败"
    );
    if (result.success) {
      setFormState({ name: "", email: "", message: "" });
    }
  };

  if (loading) {
    return <div className="page">加载中...</div>;
  }

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">Software Engineer</p>
          <h1>{data?.profile.name}</h1>
          <p className="subtitle">{data?.profile.title}</p>
          <p>{data?.profile.summary}</p>
          <div className="meta">
            <span>{data?.profile.location}</span>
            <span>{data?.profile.email}</span>
            <span>{data?.profile.phone}</span>
          </div>
        </div>
      </header>

      <section className="section">
        <h2>Experience</h2>
        {data?.experience.map((item) => (
          <article key={`${item.company}-${item.role}`} className="card">
            <div className="card-header">
              <h3>{item.role}</h3>
              <span>{item.date}</span>
            </div>
            <p className="company">{item.company}</p>
            <ul>
              {item.highlights.map((highlight, index) => (
                <li key={index}>{highlight}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="section">
        <h2>Education</h2>
        {data?.education.map((item) => (
          <article key={item.school} className="card">
            <div className="card-header">
              <h3>{item.school}</h3>
              <span>{item.date}</span>
            </div>
            <p>{item.degree}</p>
            <p>{item.details}</p>
          </article>
        ))}
      </section>

      <section className="section">
        <h2>Technical Skills</h2>
        <div className="skills">
          {data?.skills.map((skill) => (
            <span key={skill} className="skill">
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Projects</h2>
        {data?.projects.map((project) => (
          <article key={project.name} className="card">
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <p className="project-tech">{project.tech.join(" · ")}</p>
          </article>
        ))}
      </section>

      <section className="section">
        <h2>Contact</h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            姓名
            <input
              value={formState.name}
              onChange={(e) => handleChange("name", e.target.value)}
              required
            />
          </label>

          <label>
            邮箱
            <input
              type="email"
              value={formState.email}
              onChange={(e) => handleChange("email", e.target.value)}
              required
            />
          </label>

          <label>
            信息
            <textarea
              value={formState.message}
              onChange={(e) => handleChange("message", e.target.value)}
              required
            />
          </label>

          <button type="submit">发送消息</button>
          {contactStatus && <p className="status">{contactStatus}</p>}
        </form>
      </section>

      <section className="section">
        <h2>References</h2>
        <p>{data?.references.join(" · ")}</p>
      </section>
    </div>
  );
}

export default App;
