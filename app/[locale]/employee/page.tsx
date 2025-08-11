"use client";

import { useTranslations } from "next-intl";
import { Plus, Search, Filter, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function EmployeePage() {
  const t = useTranslations("navigation");
  const tCommon = useTranslations("common");
  const tEmployee = useTranslations("employee");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{t("employee")}</h1>
          <p className="text-muted-foreground">{tEmployee("manageInfo")}</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          {tEmployee("add")}
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder={tEmployee("searchPlaceholder")}
              className="pl-10"
            />
          </div>
        </div>
        <Button variant="outline">
          <Filter className="mr-2 h-4 w-4" />
          {tCommon("filter")}
        </Button>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          {tCommon("export")}
        </Button>
      </div>

      <div className="bg-card rounded-xl border">
        <div className="p-6 text-center text-muted-foreground">
          {tEmployee("managementInterface")}
        </div>
      </div>
    </div>
  );
}
