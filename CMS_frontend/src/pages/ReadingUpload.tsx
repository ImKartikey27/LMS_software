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
import { uploadReading, getModules, type Module } from "@/lib/api";
import { validateImageFile, UPLOAD_CONFIG } from "@/lib/upload-validation";

export function ReadingUpload() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [readingName, setReadingName] = useState("");
  const [readingRank, setReadingRank] = useState("");
  const [readingImg, setReadingImg] = useState<File | null>(null);
  const [moduleId, setModuleId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [modules, setModules] = useState<Module[]>([]);
  const [isLoadingModules, setIsLoadingModules] = useState(true);

  useEffect(() => {
    const fetchModules = async () => {
      try {
        const data = await getModules();
        setModules(data);
      } catch (error) {
        toast.error("Failed to load modules");
        console.error(error);
      } finally {
        setIsLoadingModules(false);
      }
    };
    fetchModules();
  }, []);

  const resetForm = () => {
    setReadingName("");
    setReadingRank("");
    setReadingImg(null);
    setModuleId("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const validation = validateImageFile(file);
      if (!validation.valid) {
        toast.error(validation.error);
        e.target.value = "";
        setReadingImg(null);
        return;
      }
      setReadingImg(file);
    } else {
      setReadingImg(null);
    }
  };

  const handleUpload = async () => {
    if (!readingName || !readingRank || !readingImg || !moduleId) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    try {
      const response = await uploadReading({
        reading_name: readingName,
        reading_rank: parseInt(readingRank, 10),
        reading_img: readingImg,
        moduleId: moduleId,
      });

      if (response.ok) {
        toast.success("Reading uploaded successfully");
        resetForm();
      } else {
        toast.error("Failed to upload reading");
      }
    } catch (error) {
      toast.error("Error uploading reading");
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
          <CardTitle className="text-2xl">Upload Reading</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="readingName">Reading Name</Label>
            <Input
              id="readingName"
              value={readingName}
              onChange={(e) => setReadingName(e.target.value)}
              placeholder="Enter reading name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="readingRank">Reading Rank</Label>
            <Input
              id="readingRank"
              type="number"
              value={readingRank}
              onChange={(e) => setReadingRank(e.target.value)}
              placeholder="Enter reading rank"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="readingImg">Reading Image</Label>
            <Input
              id="readingImg"
              type="file"
              ref={fileInputRef}
              accept={UPLOAD_CONFIG.IMAGE.extensions.join(",")}
              onChange={handleFileChange}
            />
            <p className="text-sm text-muted-foreground">
              {UPLOAD_CONFIG.IMAGE.description} (Max 5MB)
            </p>
          </div>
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
