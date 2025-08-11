"use client";

import { useTranslations } from "next-intl";
import { Calendar, Clock, Users, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AttendancePage() {
  const t = useTranslations("navigation");
  const tAttendance = useTranslations("attendance");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{t("attendance")}</h1>
          <p className="text-muted-foreground">
            {tAttendance("trackAttendance")}
          </p>
        </div>
        <Button>
          <CheckCircle className="mr-2 h-4 w-4" />
          {tAttendance("markAttendance")}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          {
            title: tAttendance("presentToday"),
            value: "45",
            icon: Users,
            color: "text-green-600",
          },
          {
            title: tAttendance("absentToday"),
            value: "3",
            icon: Users,
            color: "text-red-600",
          },
          {
            title: tAttendance("lateArrivals"),
            value: "7",
            icon: Clock,
            color: "text-orange-600",
          },
          {
            title: tAttendance("earlyDepartures"),
            value: "2",
            icon: Calendar,
            color: "text-blue-600",
          },
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="stat-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </div>
                <Icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-card rounded-xl border">
        <div className="p-6 text-center text-muted-foreground">
          {tAttendance("managementInterface")}
        </div>
      </div>
    </div>
  );
}
