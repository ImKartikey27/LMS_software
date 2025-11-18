// API Configuration - Update these endpoints with your actual API URLs
const API_BASE_URL = "http://localhost:3000";

export const API_ENDPOINTS = {
  modules: `${API_BASE_URL}/modules`,
  readings: `${API_BASE_URL}/reading`,
  learningOutcomes: `${API_BASE_URL}/los`,
  subtopics: `${API_BASE_URL}/subtopic`,
  practiceQuestions: `${API_BASE_URL}/practicequestions`,
  examQuestions: `${API_BASE_URL}/examlevelquestions`,
  mockExams: `${API_BASE_URL}/mockexams`,
  mockQuestions: `${API_BASE_URL}/mockquestions`,
};

// Response interfaces for GET requests
export interface Module {
  id: string;
  module_name: string;
  module_rank: number;
}

export interface Reading {
  id: string;
  reading_name: string;
  reading_rank: number;
  moduleId: string;
}

export interface LearningOutcome {
  id: string;
  los_name: string;
  los_rank: number;
  readingId: string;
}

export interface Subtopic {
  id: string;
  subtopic_name: string;
  subtopic_rank: string;
  losId: string;
}

export interface MockExam {
  id: string;
  mock_exam_name: string;
  paper: string;
  max_time_sec: number;
}

// GET functions
export async function getModules(): Promise<Module[]> {
  const response = await fetch(API_ENDPOINTS.modules);
  if (!response.ok) {
    throw new Error("Failed to fetch modules");
  }
  const result = await response.json();
  return result.data || [];
}

export async function getReadings(): Promise<Reading[]> {
  const response = await fetch(API_ENDPOINTS.readings);
  if (!response.ok) {
    throw new Error("Failed to fetch readings");
  }
  const result = await response.json();
  return result.data || [];
}

export async function getLearningOutcomes(): Promise<LearningOutcome[]> {
  const response = await fetch(API_ENDPOINTS.learningOutcomes);
  if (!response.ok) {
    throw new Error("Failed to fetch learning outcomes");
  }
  const result = await response.json();
  return result.data || [];
}

export async function getSubtopics(): Promise<Subtopic[]> {
  const response = await fetch(API_ENDPOINTS.subtopics);
  if (!response.ok) {
    throw new Error("Failed to fetch subtopics");
  }
  const result = await response.json();
  return result.data || [];
}

export async function getMockExams(): Promise<MockExam[]> {
  const response = await fetch(API_ENDPOINTS.mockExams);
  if (!response.ok) {
    throw new Error("Failed to fetch mock exams");
  }
  const result = await response.json();
  return result.data || [];
}

// Filtered GET functions for cascading dropdowns
export async function getReadingsByModule(moduleId: string): Promise<Reading[]> {
  const response = await fetch(`${API_BASE_URL}/reading/module/${moduleId}`);
  if (!response.ok) {
    throw new Error("Failed to fetch readings for module");
  }
  const result = await response.json();
  return result.data || [];
}

export async function getLearningOutcomesByReading(readingId: string): Promise<LearningOutcome[]> {
  const response = await fetch(`${API_BASE_URL}/los/reading/${readingId}`);
  if (!response.ok) {
    throw new Error("Failed to fetch learning outcomes for reading");
  }
  const result = await response.json();
  return result.data || [];
}

export async function getSubtopicsByLearningOutcome(losId: string): Promise<Subtopic[]> {
  const response = await fetch(`${API_BASE_URL}/subtopic/los/${losId}`);
  if (!response.ok) {
    throw new Error("Failed to fetch subtopics for learning outcome");
  }
  const result = await response.json();
  return result.data || [];
}

// Module upload
export interface ModuleData {
  module_name: string;
  module_rank: number;
  module_img: File;
}

export async function uploadModule(data: ModuleData): Promise<Response> {
  const formData = new FormData();
  formData.append("module_name", data.module_name);
  formData.append("module_rank", data.module_rank.toString());
  formData.append("module_img", data.module_img);

  return fetch(API_ENDPOINTS.modules, {
    method: "POST",
    body: formData,
  });
}

// Reading upload
export interface ReadingData {
  reading_name: string;
  reading_rank: number;
  reading_img: File;
  moduleId: string;
}

export async function uploadReading(data: ReadingData): Promise<Response> {
  const formData = new FormData();
  formData.append("reading_name", data.reading_name);
  formData.append("reading_rank", data.reading_rank.toString());
  formData.append("reading_img", data.reading_img);
  formData.append("moduleId", data.moduleId);

  return fetch(API_ENDPOINTS.readings, {
    method: "POST",
    body: formData,
  });
}

// Learning Outcome upload
export interface LearningOutcomeData {
  los_name: string;
  los_rank: number;
  readingId: string;
}

export async function uploadLearningOutcome(data: LearningOutcomeData): Promise<Response> {
  return fetch(API_ENDPOINTS.learningOutcomes, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
}

// Subtopic upload (with file)
export interface SubtopicData {
  subtopic_name: string;
  subtopic_rank: string;
  losId: string;
  file: File;
}

export async function uploadSubtopic(data: SubtopicData): Promise<Response> {
  const formData = new FormData();
  formData.append("subtopic_name", data.subtopic_name);
  formData.append("subtopic_rank", data.subtopic_rank);
  formData.append("losId", data.losId);
  formData.append("file", data.file);

  return fetch(API_ENDPOINTS.subtopics, {
    method: "POST",
    body: formData,
  });
}

// Question upload (shared interface for practice and exam questions)
export interface QuestionData {
  question_txt: string;
  option_A_txt: string;
  option_B_txt: string;
  option_C_txt: string;
  option_D_txt: string;
  subtopicId: string;
  difficulty: string;
  explanation: string;
  correct_option: string;
  question_img: File | null;
  option_A_img: File | null;
  option_B_img: File | null;
  option_C_img: File | null;
  option_D_img: File | null;
}

export async function uploadPracticeQuestion(data: QuestionData): Promise<Response> {
  const formData = new FormData();
  formData.append("question_txt", data.question_txt);
  formData.append("option_A_txt", data.option_A_txt);
  formData.append("option_B_txt", data.option_B_txt);
  formData.append("option_C_txt", data.option_C_txt);
  formData.append("option_D_txt", data.option_D_txt);
  formData.append("subtopicId", data.subtopicId);
  formData.append("difficulty", data.difficulty);
  formData.append("explanation", data.explanation);
  formData.append("correct_option", data.correct_option);
  if (data.question_img) {
    formData.append("question_img", data.question_img);
  }
  if (data.option_A_img) {
    formData.append("option_A_img", data.option_A_img);
  }
  if (data.option_B_img) {
    formData.append("option_B_img", data.option_B_img);
  }
  if (data.option_C_img) {
    formData.append("option_C_img", data.option_C_img);
  }
  if (data.option_D_img) {
    formData.append("option_D_img", data.option_D_img);
  }

  return fetch(API_ENDPOINTS.practiceQuestions, {
    method: "POST",
    body: formData,
  });
}

export async function uploadExamQuestion(data: QuestionData): Promise<Response> {
  const formData = new FormData();
  formData.append("question_txt", data.question_txt);
  formData.append("option_A_txt", data.option_A_txt);
  formData.append("option_B_txt", data.option_B_txt);
  formData.append("option_C_txt", data.option_C_txt);
  formData.append("option_D_txt", data.option_D_txt);
  formData.append("subtopicId", data.subtopicId);
  formData.append("difficulty", data.difficulty);
  formData.append("explanation", data.explanation);
  formData.append("correct_option", data.correct_option);
  if (data.question_img) {
    formData.append("question_img", data.question_img);
  }
  if (data.option_A_img) {
    formData.append("option_A_img", data.option_A_img);
  }
  if (data.option_B_img) {
    formData.append("option_B_img", data.option_B_img);
  }
  if (data.option_C_img) {
    formData.append("option_C_img", data.option_C_img);
  }
  if (data.option_D_img) {
    formData.append("option_D_img", data.option_D_img);
  }

  return fetch(API_ENDPOINTS.examQuestions, {
    method: "POST",
    body: formData,
  });
}

// Mock Exam upload
export interface MockExamData {
  mock_exam_name: string;
  paper: string;
  max_time_sec: number;
}

export async function uploadMockExam(data: MockExamData): Promise<Response> {
  return fetch(API_ENDPOINTS.mockExams, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
}

// Mock Question upload
export interface MockQuestionData {
  question_txt: string;
  option_A_txt: string;
  option_B_txt: string;
  option_C_txt: string;
  option_D_txt: string;
  explanation: string;
  correct_option: string;
  module_id: string;
  mock_exam_id: string;
  question_img: File | null;
  option_A_img: File | null;
  option_B_img: File | null;
  option_C_img: File | null;
  option_D_img: File | null;
}

export async function uploadMockQuestion(data: MockQuestionData): Promise<Response> {
  const formData = new FormData();
  formData.append("question_txt", data.question_txt);
  formData.append("option_A_txt", data.option_A_txt);
  formData.append("option_B_txt", data.option_B_txt);
  formData.append("option_C_txt", data.option_C_txt);
  formData.append("option_D_txt", data.option_D_txt);
  formData.append("explanation", data.explanation);
  formData.append("correct_option", data.correct_option);
  formData.append("module_id", data.module_id);
  formData.append("mock_exam_id", data.mock_exam_id);
  if (data.question_img) {
    formData.append("question_img", data.question_img);
  }
  if (data.option_A_img) {
    formData.append("option_A_img", data.option_A_img);
  }
  if (data.option_B_img) {
    formData.append("option_B_img", data.option_B_img);
  }
  if (data.option_C_img) {
    formData.append("option_C_img", data.option_C_img);
  }
  if (data.option_D_img) {
    formData.append("option_D_img", data.option_D_img);
  }

  return fetch(API_ENDPOINTS.mockQuestions, {
    method: "POST",
    body: formData,
  });
}
