import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface Weld {
  id: string;
  imageUrl: string;
  result: string;
  confidence: number | string;
}

export function WeldImagePanel({ weld }: { weld: Weld | null }) {
  if (!weld) {
    return (
      <Card>
        <CardContent className="p-4 flex items-center justify-center h-48">
          <span className="text-muted-foreground">
            Waiting for weld data...
          </span>
        </CardContent>
      </Card>
    );
  }

  const isGood = weld.result === "good_weld";

  return (
    <Card>
      <CardContent className="p-4">
        
        {/* Title */}
        <h3 className="text-lg font-semibold mb-3">
          Weld Quality (AI)
        </h3>

        {/* Image */}
       <div className="w-full h-48 flex items-center justify-center bg-black rounded-md border">
        <img
            src={weld.imageUrl}
            alt="Weld"
            className="max-h-full max-w-full object-contain"
        />
        </div>

        {/* Result + Confidence */}
        <div className="mt-3 flex justify-between items-center">

          {/* Status Badge */}
          <span
            className={`px-3 py-1 rounded text-sm font-medium ${
              isGood
                ? "bg-green-500 text-white"
                : "bg-red-500 text-white"
            }`}
          >
            {isGood ? "GOOD" : "DEFECT"}
          </span>

          {/* Confidence */}
          <span className="text-sm text-muted-foreground">
            {Number(weld.confidence).toFixed(1)}%
          </span>

        </div>
      </CardContent>
    </Card>
  );
}