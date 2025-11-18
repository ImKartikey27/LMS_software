import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MultiSelect } from "@/components/ui/multi-select";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { uploadMockQuestion, getModules, getMockExams, type Module, type MockExam } from "@/lib/api";
import { validateImageFile, UPLOAD_CONFIG } from "@/lib/upload-validation";

const correctOptionChoices = [
  { value: "A", label: "A" },
  { value: "B", label: "B" },
  { value: "C", label: "C" },
  { value: "D", label: "D" },
];

export function MockQuestionUpload() {
  const navigate = useNavigate();
  const questionImgRef = useRef<HTMLInputElement>(null);
  const optionAImgRef = useRef<HTMLInputElement>(null);
  const optionBImgRef = useRef<HTMLInputElement>(null);
  const optionCImgRef = useRef<HTMLInputElement>(null);
  const optionDImgRef = useRef<HTMLInputElement>(null);

  const [questionTxt, setQuestionTxt] = useState("");
  const [optionATxt, setOptionATxt] = useState("");
  const [optionBTxt, setOptionBTxt] = useState("");
  const [optionCTxt, setOptionCTxt] = useState("");
  const [optionDTxt, setOptionDTxt] = useState("");
  const [explanation, setExplanation] = useState("");
  const [correctOptions, setCorrectOptions] = useState<string[]>([]);
  const [moduleId, setModuleId] = useState("");
  const [mockExamId, setMockExamId] = useState("");
  const [questionImg, setQuestionImg] = useState<File | null>(null);
  const [optionAImg, setOptionAImg] = useState<File | null>(null);
  const [optionBImg, setOptionBImg] = useState<File | null>(null);
  const [optionCImg, setOptionCImg] = useState<File | null>(null);
  const [optionDImg, setOptionDImg] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [modules, setModules] = useState<Module[]>([]);
  const [mockExams, setMockExams] = useState<MockExam[]>([]);
  const [isLoadingModules, setIsLoadingModules] = useState(true);
  const [isLoadingMockExams, setIsLoadingMockExams] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [modulesData, mockExamsData] = await Promise.all([
          getModules(),
          getMockExams(),
        ]);
        setModules(modulesData);
        setMockExams(mockExamsData);
      } catch (error) {
        toast.error("Failed to load data");
        console.error(error);
      } finally {
        setIsLoadingModules(false);
        setIsLoadingMockExams(false);
      }
    };
    fetchData();
  }, []);

  const resetForm = () => {
    setQuestionTxt("");
    setOptionATxt("");
    setOptionBTxt("");
    setOptionCTxt("");
    setOptionDTxt("");
    setExplanation("");
    setCorrectOptions([]);
    setModuleId("");
    setMockExamId("");
    setQuestionImg(null);
    setOptionAImg(null);
    setOptionBImg(null);
    setOptionCImg(null);
    setOptionDImg(null);
    if (questionImgRef.current) questionImgRef.current.value = "";
    if (optionAImgRef.current) optionAImgRef.current.value = "";
    if (optionBImgRef.current) optionBImgRef.current.value = "";
    if (optionCImgRef.current) optionCImgRef.current.value = "";
    if (optionDImgRef.current) optionDImgRef.current.value = "";
  };

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (file: File | null) => void
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const validation = validateImageFile(file);
      if (!validation.valid) {
        toast.error(validation.error);
        e.target.value = "";
        setter(null);
        return;
      }
      setter(file);
    } else {
      setter(null);
    }
  };

  const handleUpload = async () => {
    if (
      !questionTxt ||
      !optionATxt ||
      !optionBTxt ||
      !optionCTxt ||
      !optionDTxt ||
      !explanation ||
      correctOptions.length === 0 ||
      !moduleId ||
      !mockExamId
    ) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsLoading(true);
    try {
      const response = await uploadMockQuestion({
        question_txt: questionTxt,
        option_A_txt: optionATxt,
        option_B_txt: optionBTxt,
        option_C_txt: optionCTxt,
        option_D_txt: optionDTxt,
        explanation: explanation,
        correct_option: JSON.stringify(correctOptions),
        module_id: moduleId,
        mock_exam_id: mockExamId,
        question_img: questionImg,
        option_A_img: optionAImg,
        option_B_img: optionBImg,
        option_C_img: optionCImg,
        option_D_img: optionDImg,
      });

      if (response.ok) {
        toast.success("Mock question uploaded successfully");
        resetForm();
      } else {
        toast.error("Failed to upload mock question");
      }
    } catch (error) {
      toast.error("Error uploading mock question");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-2xl">Upload Mock Question</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="questionTxt">Question Text</Label>
            <Input
              id="questionTxt"
              value={questionTxt}
              onChange={(e) => setQuestionTxt(e.target.value)}
              placeholder="Enter question text"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="optionATxt">Option A</Label>
              <Input
                id="optionATxt"
                value={optionATxt}
                onChange={(e) => setOptionATxt(e.target.value)}
                placeholder="Option A text"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="optionBTxt">Option B</Label>
              <Input
                id="optionBTxt"
                value={optionBTxt}
                onChange={(e) => setOptionBTxt(e.target.value)}
                placeholder="Option B text"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="optionCTxt">Option C</Label>
              <Input
                id="optionCTxt"
                value={optionCTxt}
                onChange={(e) => setOptionCTxt(e.target.value)}
                placeholder="Option C text"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="optionDTxt">Option D</Label>
              <Input
                id="optionDTxt"
                value={optionDTxt}
                onChange={(e) => setOptionDTxt(e.target.value)}
                placeholder="Option D text"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="explanation">Explanation</Label>
            <Input
              id="explanation"
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              placeholder="Enter explanation"
            />
          </div>

          <div className="space-y-2">
            <Label>Correct Option(s)</Label>
            <MultiSelect
              options={correctOptionChoices}
              onValueChange={setCorrectOptions}
              defaultValue={correctOptions}
              placeholder="Select correct option(s)"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Module</Label>
              <Select
                value={moduleId}
                onValueChange={setModuleId}
                disabled={isLoadingModules}
              >
                <SelectTrigger>
                  <SelectValue
                    placeholder={
                      isLoadingModules ? "Loading modules..." : "Select a module"
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  {modules.map((module) => (
                    <SelectItem key={module.id} value={module.id}>
                      {module.module_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Mock Exam</Label>
              <Select
                value={mockExamId}
                onValueChange={setMockExamId}
                disabled={isLoadingMockExams}
              >
                <SelectTrigger>
                  <SelectValue
                    placeholder={
                      isLoadingMockExams ? "Loading mock exams..." : "Select a mock exam"
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  {mockExams.map((exam) => (
                    <SelectItem key={exam.id} value={exam.id}>
                      {exam.mock_exam_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="questionImg">Question Image (Optional)</Label>
            <Input
              id="questionImg"
              type="file"
              ref={questionImgRef}
              accept={UPLOAD_CONFIG.IMAGE.extensions.join(",")}
              onChange={(e) => handleImageChange(e, setQuestionImg)}
            />
            <p className="text-sm text-muted-foreground">
              {UPLOAD_CONFIG.IMAGE.description} (Max 5MB)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="optionAImg">Option A Image (Optional)</Label>
              <Input
                id="optionAImg"
                type="file"
                ref={optionAImgRef}
                accept={UPLOAD_CONFIG.IMAGE.extensions.join(",")}
                onChange={(e) => handleImageChange(e, setOptionAImg)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="optionBImg">Option B Image (Optional)</Label>
              <Input
                id="optionBImg"
                type="file"
                ref={optionBImgRef}
                accept={UPLOAD_CONFIG.IMAGE.extensions.join(",")}
                onChange={(e) => handleImageChange(e, setOptionBImg)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="optionCImg">Option C Image (Optional)</Label>
              <Input
                id="optionCImg"
                type="file"
                ref={optionCImgRef}
                accept={UPLOAD_CONFIG.IMAGE.extensions.join(",")}
                onChange={(e) => handleImageChange(e, setOptionCImg)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="optionDImg">Option D Image (Optional)</Label>
              <Input
                id="optionDImg"
                type="file"
                ref={optionDImgRef}
                accept={UPLOAD_CONFIG.IMAGE.extensions.join(",")}
                onChange={(e) => handleImageChange(e, setOptionDImg)}
              />
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            {UPLOAD_CONFIG.IMAGE.description} (Max 5MB each)
          </p>

          <div className="flex gap-2 pt-4">
            <Button onClick={handleUpload} disabled={isLoading}>
              {isLoading ? "Uploading..." : "Upload"}
            </Button>
            <Button variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button variant="secondary" onClick={resetForm}>
              Clear
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
