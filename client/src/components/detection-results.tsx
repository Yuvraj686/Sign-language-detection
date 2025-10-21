import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Trash2, MessageSquare } from "lucide-react";
import { DetectedGesture } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";

interface DetectionResultsProps {
  currentGesture: string | null;
  confidence: number;
  history: DetectedGesture[];
  onClearHistory: () => void;
}

export function DetectionResults({
  currentGesture,
  confidence,
  history,
  onClearHistory,
}: DetectionResultsProps) {
  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-4">
        <CardTitle className="text-xl font-semibold">Translation</CardTitle>
        {history.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearHistory}
            data-testid="button-clear-history"
            className="gap-2"
          >
            <Trash2 className="h-4 w-4" />
            Clear
          </Button>
        )}
      </CardHeader>

      <CardContent className="flex-1 space-y-6">
        <div className="space-y-3">
          <div className="min-h-[80px] flex items-center justify-center p-6 bg-muted rounded-md">
            {currentGesture ? (
              <div className="text-center space-y-2">
                <p
                  className="text-3xl md:text-4xl font-semibold font-mono text-chart-2"
                  data-testid="text-current-gesture"
                >
                  {currentGesture}
                </p>
                <div className="space-y-1">
                  <Progress value={confidence} className="h-1.5" data-testid="progress-confidence" />
                  <p className="text-xs text-muted-foreground" data-testid="text-confidence">
                    {confidence}% confidence
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center" data-testid="container-no-gesture">
                <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-2 opacity-50" data-testid="icon-no-gesture" />
                <p className="text-sm text-muted-foreground" data-testid="text-no-gesture">
                  No gesture detected yet
                </p>
              </div>
            )}
          </div>
        </div>

        {history.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-muted-foreground">Recent Detections</h3>
            <ScrollArea className="h-[300px] md:h-[400px]">
              <div className="space-y-2 pr-4">
                {history.map((item, index) => (
                  <div
                    key={`${item.timestamp}-${index}`}
                    className="flex items-center justify-between gap-4 p-3 bg-muted rounded-md hover-elevate"
                    data-testid={`history-item-${index}`}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-mono font-semibold text-lg truncate" data-testid={`history-gesture-${index}`}>
                        {item.gesture}
                      </p>
                      <p className="text-xs text-muted-foreground" data-testid={`history-time-${index}`}>
                        {formatDistanceToNow(new Date(item.timestamp), { addSuffix: true })}
                      </p>
                    </div>
                    <Badge variant="secondary" className="shrink-0" data-testid={`history-confidence-${index}`}>
                      {item.confidence}%
                    </Badge>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        )}

        {history.length === 0 && !currentGesture && (
          <div className="text-center py-8" data-testid="container-empty-history">
            <p className="text-sm text-muted-foreground" data-testid="text-empty-history">
              Start the camera and make a gesture to begin translation
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
