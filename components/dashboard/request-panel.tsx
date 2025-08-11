"use client";

import { useTranslations } from "next-intl";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function RequestPanel() {
  const t = useTranslations("dashboard");
  const tCommon = useTranslations("common");

  const requests = [
    {
      name: "Amy Aphrodite Zamora Peck",
      reason: "scs2Cd",
      status: "approved",
      avatar:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      name: "Maisha Lucy Zamora Gonzales",
      reason: "",
      status: "approved",
      avatar:
        "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      name: "Maisha Lucy Zamora Gonzales",
      reason: "",
      status: "approved",
      avatar:
        "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      name: "Maisha Lucy Zamora Gonzales",
      reason: "",
      status: "approved",
      avatar:
        "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
  ];

  return (
    <div className="chart-container">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">{t("requests")}</h3>
        <Button variant="link" className="text-primary">
          {t("seeAllRequests")} <ArrowRight className="ml-1 h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-4">
        {requests.map((request, index) => (
          <div
            key={index}
            className="flex items-center gap-3 p-3 border rounded-lg"
          >
            <img
              src={request.avatar}
              alt={request.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{request.name}</p>
              {request.reason && (
                <p className="text-sm text-muted-foreground">
                  {tCommon("reason")}: {request.reason}
                </p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded">
                {t("approved")}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
