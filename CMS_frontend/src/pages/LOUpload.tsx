import { useState, useEffect } from "react";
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
import { uploadLearningOutcome, getReadings, type Reading } from "@/lib/api";

export function LOUpload() {
  const navigate = useNavigate();
  const [losName, setLosName] = useState("");
  const [losRank, setLosRank] = useState("");
  const [readingId, setReadingId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [readings, setReadings] = useState<Reading[]>([]);
  const [isLoadingReadings, setIsLoadingReadings] = useState(true);

  useEffect(() => {
    const fetchReadings = async () => {
      try {
        const data = await getReadings();
        setReadings(data);
      } catch (error) {
        toast.error("Failed to load readings");
        console.error(error);
      } finally {
        setIsLoadingReadings(false);
      }
    };
    fetchReadings();
  }, []);

  const resetForm = () => {
    setLosName("");
    setLosRank("");
    setReadingId("");
  };

  const handleUpload = async () => {
    if (!losName || !losRank || !readingId) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    try {
      const response = await uploadLearningOutcome({
        los_name: losName,
        los_rank: parseInt(losRank, 10),
        readingId: readingId,
      });

      if (response.ok) {
        toast.success("Learning Outcome uploaded successfully");
        resetForm();
      } else {
        toast.error("Failed to upload learning outcome");
      }
    } catch (error) {
      toast.error("Error uploading learning outcome");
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
          <CardTitle className="text-2xl">Upload Learning Outcome</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="losName">Learning Outcome Name</Label>
            <Input
              id="losName"
              value={losName}
              onChange={(e) => setLosName(e.target.value)}
              placeholder="Enter learning outcome name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="losRank">Learning Outcome Rank</Label>
            <Input
              id="losRank"
              type="number"
              value={losRank}
              onChange={(e) => setLosRank(e.target.value)}
              placeholder="Enter learning outcome rank"
            />
          </div>
          <div className="space-y-2">
            <Label>Reading</Label>
            <Select
              value={readingId}
              onValueChange={setReadingId}
              disabled={isLoadingReadings}
            >
              <SelectTrigger>
                <SelectValue
                  placeholder={
                    isLoadingReadings ? "Loading readings..." : "Select a reading"
                  }
                />
              </SelectTrigger>
              <SelectContent>
                {readings.map((reading) => (
                  <SelectItem key={reading.id} value={reading.id}>
                    {reading.reading_name}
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
