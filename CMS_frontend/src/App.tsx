import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { ModuleUpload } from "./pages/ModuleUpload";
import { ReadingUpload } from "./pages/ReadingUpload";
import { LOUpload } from "./pages/LOUpload";
import { SubtopicUpload } from "./pages/SubtopicUpload";
import { PracticeQuestionUpload } from "./pages/PracticeQuestionUpload";
import { ExamQuestionUpload } from "./pages/ExamQuestionUpload";
import { MockExamUpload } from "./pages/MockExamUpload";
import { MockQuestionUpload } from "./pages/MockQuestionUpload";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/upload/modules" element={<ModuleUpload />} />
        <Route path="/upload/readings" element={<ReadingUpload />} />
        <Route path="/upload/learning-outcomes" element={<LOUpload />} />
        <Route path="/upload/subtopics" element={<SubtopicUpload />} />
        <Route path="/upload/practice-questions" element={<PracticeQuestionUpload />} />
        <Route path="/upload/exam-questions" element={<ExamQuestionUpload />} />
        <Route path="/upload/mock-exams" element={<MockExamUpload />} />
        <Route path="/upload/mock-questions" element={<MockQuestionUpload />} />
      </Routes>
    </Router>
  );
}

export default App;
