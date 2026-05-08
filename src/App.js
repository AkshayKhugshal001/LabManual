import { useState } from "react";
import Sidebar from "./components/Sidebar";
import QuestionList from "./components/QuestionList";
import { htmlQuestions } from "./data/htmlQuestions";
import { cssQuestions } from "./data/cssQuestions";
import { jsQuestions } from "./data/jsQuestions";
import { phpQuestions } from "./data/phpQuestions";
import { reactQuestions } from "./data/reactQuestions";

const topicMap = {
  html: { label: "HTML5", questions: htmlQuestions, accent: "var(--accent-html)" },
  css: { label: "CSS3", questions: cssQuestions, accent: "var(--accent-css)" },
  js: { label: "JavaScript", questions: jsQuestions, accent: "var(--accent-js)" },
  php: { label: "PHP", questions: phpQuestions, accent: "var(--accent-php)" },
  react: { label: "React", questions: reactQuestions, accent: "var(--accent-react)" },
};

export default function App() {
  const [activeTopic, setActiveTopic] = useState("html");

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar activeTopic={activeTopic} setActiveTopic={setActiveTopic} topicMap={topicMap} />
      <main style={{
        marginLeft: "var(--sidebar-w)",
        flex: 1,
        padding: "40px 48px",
        minHeight: "100vh",
        background: "var(--bg)"
      }}>
        <div style={{ maxWidth: 900 }}>
          <div style={{ marginBottom: 36 }}>
            <p style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              color: "var(--text-muted)",
              letterSpacing: 2,
              textTransform: "uppercase",
              marginBottom: 8
            }}>
              B.Tech CSE · Sem VI · PCS-693
            </p>
            <h1 style={{
              fontSize: 32,
              fontWeight: 800,
              color: topicMap[activeTopic].accent,
              transition: "color 0.3s"
            }}>
              {topicMap[activeTopic].label}
            </h1>
            <p style={{ color: "var(--text-muted)", marginTop: 6, fontSize: 14 }}>
              {topicMap[activeTopic].questions.length} practicals
            </p>
          </div>
          <QuestionList
            questions={topicMap[activeTopic].questions}
            accent={topicMap[activeTopic].accent}
            topic={activeTopic}
          />
        </div>
      </main>
    </div>
  );
}