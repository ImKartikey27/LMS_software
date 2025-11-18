import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { uploadMockExam } from "@/lib/api";

export function MockExamUpload() {
  const navigate = useNavigate();
  const [mockExamName, setMockExamName] = useState("");
  const [paper, setPaper] = useState("");
  const [maxTimeMin, setMaxTimeMin] = useState(""); // Store as minutes for display
  const [isLoading, setIsLoading] = useState(false);

  const resetForm = () => {
    setMockExamName("");
    setPaper("");
    setMaxTimeMin("");
  };

  const handleUpload = async () => {
    if (!mockExamName || !paper || !maxTimeMin) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    try {
      // Convert minutes to seconds for backend
      const maxTimeInSeconds = parseInt(maxTimeMin, 10) * 60;

      const response = await uploadMockExam({
        mock_exam_name: mockExamName,
        paper: paper,
        max_time_sec: maxTimeInSeconds,
      });

      if (response.ok) {
        toast.success("Mock exam uploaded successfully");
        resetForm();
      } else {
        toast.error("Failed to upload mock exam");
      }
    } catch (error) {
      toast.error("Error uploading mock exam");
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
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="text-2xl">Upload Mock Exam</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="mockExamName">Mock Exam Name</Label>
            <Input
              id="mockExamName"
              value={mockExamName}
              onChange={(e) => setMockExamName(e.target.value)}
              placeholder="Enter mock exam name"
            />
          </div>
          <div className="space-y-2">
            <Label>Paper</Label>
            <Select value={paper} onValueChange={setPaper}>
              <SelectTrigger>
                <SelectValue placeholder="Select a paper" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="PAPER_1">PAPER_1</SelectItem>
                <SelectItem value="PAPER_2">PAPER_2</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="maxTimeMin">Max Time (minutes)</Label>
            <Input
              id="maxTimeMin"
              type="number"
              value={maxTimeMin}
              onChange={(e) => setMaxTimeMin(e.target.value)}
              placeholder="e.g., 60"
            />
          </div>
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
