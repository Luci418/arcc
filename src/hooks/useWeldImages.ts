import { useEffect, useState } from "react";
import { fetchWeldImages } from "@/lib/awsApi";

export const useWeldImages = () => {
  const [latest, setLatest] = useState<any>(null);

  useEffect(() => {
    let lastId: string | null = null;

    const interval = setInterval(async () => {
      const data = await fetchWeldImages();

      if (data.length > 0) {
        const newest = data[0];

        if (newest.id !== lastId) {
          lastId = newest.id;
          setLatest(newest);
        }
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return { latest };
};