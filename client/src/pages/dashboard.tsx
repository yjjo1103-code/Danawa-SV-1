import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { TrendingUp, BarChart3 } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { FilterPanel } from "@/components/filter-panel";
import { ModelCard } from "@/components/model-card";
import { ModelCardSkeleton } from "@/components/model-card-skeleton";
import { EmptyState } from "@/components/empty-state";
import type { RadarResponse, Nation } from "@shared/schema";

export default function Dashboard() {
  const [month, setMonth] = useState<string>("");
  const [nation, setNation] = useState<Nation>("domestic");
  const [minSales, setMinSales] = useState(300);
  const [excludeNew, setExcludeNew] = useState(false);

  const queryUrl = month 
    ? `/api/radar?nation=${nation}&month=${month}` 
    : `/api/radar?nation=${nation}`;
  
  const { data, isLoading, error } = useQuery<RadarResponse>({
    queryKey: [queryUrl],
  });

  const availableMonths = data?.availableMonths ?? [];
  const currentMonth = month || data?.month || "";

  const filteredModels = useMemo(() => {
    if (!data?.models) return [];
    
    return data.models
      .filter((model) => {
        if (model.sales < minSales) return false;
        if (excludeNew && model.isNew) return false;
        return true;
      })
      .slice(0, 20);
  }, [data?.models, minSales, excludeNew]);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center">
              <TrendingUp className="w-7 h-7 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-4xl font-bold leading-tight" data-testid="text-title">급상승 모델 레이더</h1>
              <p className="text-sm text-muted-foreground hidden sm:block">다나와 자동차 판매실적</p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <FilterPanel
          month={currentMonth}
          nation={nation}
          minSales={minSales}
          excludeNew={excludeNew}
          availableMonths={availableMonths}
          onMonthChange={setMonth}
          onNationChange={setNation}
          onMinSalesChange={setMinSales}
          onExcludeNewChange={setExcludeNew}
        />

        <div className="flex items-center gap-3 mb-6">
          <BarChart3 className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-semibold" data-testid="text-section-title">
            {nation === "domestic" ? "국산" : "수입"} 급상승 모델 Top 20
          </h2>
        </div>

        {error && (
          <div className="text-center py-16" data-testid="error-state">
            <p className="text-destructive font-medium">데이터를 불러오는 중 오류가 발생했습니다.</p>
            <p className="text-muted-foreground text-sm mt-1">잠시 후 다시 시도해 주세요.</p>
          </div>
        )}

        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" data-testid="loading-state">
            {Array.from({ length: 9 }).map((_, i) => (
              <ModelCardSkeleton key={i} />
            ))}
          </div>
        )}

        {!isLoading && !error && filteredModels.length === 0 && (
          <EmptyState />
        )}

        {!isLoading && !error && filteredModels.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" data-testid="model-grid">
            {filteredModels.map((model, index) => (
              <ModelCard key={model.id} model={model} displayRank={index + 1} />
            ))}
          </div>
        )}

        <footer className="mt-12 pt-6 border-t text-center text-sm text-muted-foreground">
          <p>
            본 데이터는{" "}
            <a
              href="https://auto.danawa.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              다나와 자동차
            </a>
            의 판매실적 정보를 기반으로 파생 지표를 제공합니다.
          </p>
          <p className="mt-1">원시 데이터 저작권은 KAMA/KAIDA에 있습니다.</p>
        </footer>
      </main>
    </div>
  );
}
