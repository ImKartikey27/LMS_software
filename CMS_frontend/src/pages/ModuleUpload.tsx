import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { uploadModule } from "@/lib/api";
import { validateImageFile, UPLOAD_CONFIG } from "@/lib/upload-validation";

export function ModuleUpload() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [moduleName, setModuleName] = useState("");
  const [moduleRank, setModuleRank] = useState("");
  const [moduleImg, setModuleImg] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const resetForm = () => {
    setModuleName("");
    setModuleRank("");
    setModuleImg(null);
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
        setModuleImg(null);
        return;
      }
      setModuleImg(file);
    } else {
      setModuleImg(null);
    }
  };

  const handleUpload = async () => {
    if (!moduleName || !moduleRank || !moduleImg) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    try {
      const response = await uploadModule({
        module_name: moduleName,
        module_rank: parseInt(moduleRank, 10),
        module_img: moduleImg,
      });

      if (response.ok) {
        toast.success("Module uploaded successfully");
        resetForm();
      } else {
        toast.error("Failed to upload module");
      }
    } catch (error) {
      toast.error("Error uploading module");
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
          <CardTitle className="text-2xl">Upload Module</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="moduleName">Module Name</Label>
            <Input
              id="moduleName"
              value={moduleName}
              onChange={(e) => setModuleName(e.target.value)}
              placeholder="Enter module name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="moduleRank">Module Rank</Label>
            <Input
              id="moduleRank"
              type="number"
              value={moduleRank}
              onChange={(e) => setModuleRank(e.target.value)}
              placeholder="Enter module rank"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="moduleImg">Module Image</Label>
            <Input
              id="moduleImg"
              type="file"
              ref={fileInputRef}
              accept={UPLOAD_CONFIG.IMAGE.extensions.join(",")}
              onChange={handleFileChange}
            />
            <p className="text-sm text-muted-foreground">
              {UPLOAD_CONFIG.IMAGE.description} (Max 5MB)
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
