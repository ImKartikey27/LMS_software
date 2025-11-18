import { useState, useRef, useEffect } from "react";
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
import { uploadSubtopic, getLearningOutcomes, type LearningOutcome } from "@/lib/api";
import { validatePDFFile, UPLOAD_CONFIG } from "@/lib/upload-validation";

export function SubtopicUpload() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [subtopicName, setSubtopicName] = useState("");
  const [subtopicRank, setSubtopicRank] = useState("");
  const [losId, setLosId] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [learningOutcomes, setLearningOutcomes] = useState<LearningOutcome[]>([]);
  const [isLoadingLOs, setIsLoadingLOs] = useState(true);

  useEffect(() => {
    const fetchLearningOutcomes = async () => {
      try {
        const data = await getLearningOutcomes();
        setLearningOutcomes(data);
      } catch (error) {
        toast.error("Failed to load learning outcomes");
        console.error(error);
      } finally {
        setIsLoadingLOs(false);
      }
    };
    fetchLearningOutcomes();
  }, []);

  const resetForm = () => {
    setSubtopicName("");
    setSubtopicRank("");
    setLosId("");
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      const validation = validatePDFFile(selectedFile);
      if (!validation.valid) {
        toast.error(validation.error);
        e.target.value = "";
        setFile(null);
        return;
      }
      setFile(selectedFile);
    } else {
      setFile(null);
    }
  };

  const handleUpload = async () => {
    if (!subtopicName || !subtopicRank || !losId || !file) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    try {
      const response = await uploadSubtopic({
        subtopic_name: subtopicName,
        subtopic_rank: subtopicRank,
        losId: losId,
        file: file,
      });

      if (response.ok) {
        toast.success("Subtopic uploaded successfully");
        resetForm();
      } else {
        toast.error("Failed to upload subtopic");
      }
    } catch (error) {
      toast.error("Error uploading subtopic");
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
          <CardTitle className="text-2xl">Upload Subtopic</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="subtopicName">Subtopic Name</Label>
            <Input
              id="subtopicName"
              value={subtopicName}
              onChange={(e) => setSubtopicName(e.target.value)}
              placeholder="Enter subtopic name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="subtopicRank">Subtopic Rank</Label>
            <Input
              id="subtopicRank"
              type="number"
              value={subtopicRank}
              onChange={(e) => setSubtopicRank(e.target.value)}
              placeholder="Enter subtopic rank"
            />
          </div>
          <div className="space-y-2">
            <Label>Learning Outcome</Label>
            <Select
              value={losId}
              onValueChange={setLosId}
              disabled={isLoadingLOs}
            >
              <SelectTrigger>
                <SelectValue
                  placeholder={
                    isLoadingLOs ? "Loading learning outcomes..." : "Select a learning outcome"
                  }
                />
              </SelectTrigger>
              <SelectContent>
                {learningOutcomes.map((lo) => (
                  <SelectItem key={lo.id} value={lo.id}>
                    {lo.los_name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="file">PDF File</Label>
            <Input
              id="file"
              type="file"
              ref={fileInputRef}
              accept={UPLOAD_CONFIG.PDF.extensions.join(",")}
              onChange={handleFileChange}
            />
            <p className="text-sm text-muted-foreground">
              {UPLOAD_CONFIG.PDF.description} (Max 10MB)
            </p>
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
