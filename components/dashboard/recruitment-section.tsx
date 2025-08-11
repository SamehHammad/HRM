"use client";

import { useTranslations } from "next-intl";
import { Users, Calendar, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function RecruitmentSection() {
  const t = useTranslations("dashboard");
  const tCommon = useTranslations("common");
  const tRecruitment = useTranslations("recruitment");

  const recruitments = [
    {
      name: "Test Candid",
      date: "24-06-24",
      avatar:
        "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      name: "Ch. Monalisa",
      date: "03-03-24",
      avatar:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      name: "Mohmed Afif",
      date: "02-11-20",
      avatar:
        "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Position wise recruitment */}
      <div className="chart-container">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">
            {t("positionWiseRecruitment")}
          </h3>
          <Select defaultValue="yearly">
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="yearly">{t("yearly")}</SelectItem>
              <SelectItem value="monthly">{t("monthly")}</SelectItem>
              <SelectItem value="weekly">{t("weekly")}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-4">
          {/* Placeholder for chart */}
          <div className="h-48 bg-muted/30 rounded-lg flex items-center justify-center text-muted-foreground">
            {t("chartPlaceholder")}
          </div>
        </div>
      </div>

      {/* New recruitment */}
      <div className="chart-container">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">{t("newRecruitment")}</h3>
        </div>
        <div className="space-y-4">
          {recruitments.map((recruitment, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-3 border rounded-lg"
            >
              <img
                src={recruitment.avatar}
                alt={recruitment.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1">
                <p className="font-medium">{recruitment.name}</p>
                <p className="text-sm text-muted-foreground">
                  {tCommon("date")}: {recruitment.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
