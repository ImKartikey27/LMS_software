import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  getModules,
  getReadings,
  getLearningOutcomes,
  getSubtopics,
  getMockExams,
} from "@/lib/api";

type UploadOption = {
  label: string;
  path: string;
  checkPrerequisite?: () => Promise<{ valid: boolean; message: string }>;
};

export function HomePage() {
  const navigate = useNavigate();
  const [loadingPath, setLoadingPath] = useState<string | null>(null);

  const uploadOptions: UploadOption[] = [
    { label: "Modules", path: "/upload/modules" },
    {
      label: "Readings",
      path: "/upload/readings",
      checkPrerequisite: async () => {
        const modules = await getModules();
        return {
          valid: modules.length > 0,
          message: "Please upload at least one module first",
        };
      },
    },
    {
      label: "Learning Outcomes",
      path: "/upload/learning-outcomes",
      checkPrerequisite: async () => {
        const readings = await getReadings();
        return {
          valid: readings.length > 0,
          message: "Please upload at least one reading first",
        };
      },
    },
    {
      label: "Subtopics",
      path: "/upload/subtopics",
      checkPrerequisite: async () => {
        const los = await getLearningOutcomes();
        return {
          valid: los.length > 0,
          message: "Please upload at least one learning outcome first",
        };
      },
    },
    {
      label: "Practice Questions",
      path: "/upload/practice-questions",
      checkPrerequisite: async () => {
        const subtopics = await getSubtopics();
        return {
          valid: subtopics.length > 0,
          message: "Please upload at least one subtopic first",
        };
      },
    },
    {
      label: "Exam Questions",
      path: "/upload/exam-questions",
      checkPrerequisite: async () => {
        const subtopics = await getSubtopics();
        return {
          valid: subtopics.length > 0,
          message: "Please upload at least one subtopic first",
        };
      },
    },
    { label: "Mock Exams", path: "/upload/mock-exams" },
    {
      label: "Mock Questions",
      path: "/upload/mock-questions",
      checkPrerequisite: async () => {
        const [modules, mockExams] = await Promise.all([
          getModules(),
          getMockExams(),
        ]);
        if (modules.length === 0) {
          return {
            valid: false,
            message: "Please upload at least one module first",
          };
        }
        if (mockExams.length === 0) {
          return {
            valid: false,
            message: "Please upload at least one mock exam first",
          };
        }
        return { valid: true, message: "" };
      },
    },
  ];

  const handleNavigation = async (option: UploadOption) => {
    if (!option.checkPrerequisite) {
      navigate(option.path);
      return;
    }

    setLoadingPath(option.path);
    try {
      const result = await option.checkPrerequisite();
      if (result.valid) {
        navigate(option.path);
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error("Failed to check prerequisites");
      console.error(error);
    } finally {
      setLoadingPath(null);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Select what to upload</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {uploadOptions.map((option) => (
              <Button
                key={option.path}
                variant="outline"
                size="lg"
                className="h-20 text-lg"
                onClick={() => handleNavigation(option)}
                disabled={loadingPath !== null}
              >
                {loadingPath === option.path ? "Checking..." : option.label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
