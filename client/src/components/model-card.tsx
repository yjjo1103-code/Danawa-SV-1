import { TrendingUp, TrendingDown, Minus, ExternalLink } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { RadarModel } from "@shared/schema";

interface ModelCardProps {
  model: RadarModel;
  displayRank: number;
}

export function ModelCard({ model, displayRank }: ModelCardProps) {
  const isPositive = model.momAbs > 0;
  const isNegative = model.momAbs < 0;
  const rankUp = model.rankChange !== null && model.rankChange > 0;
  const rankDown = model.rankChange !== null && model.rankChange < 0;

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat("ko-KR").format(num);
  };

  const formatPercent = (num: number) => {
    const sign = num > 0 ? "+" : "";
    return `${sign}${num.toFixed(1)}%`;
  };

  const formatChange = (num: number) => {
    const sign = num > 0 ? "+" : "";
    return `${sign}${formatNumber(num)}`;
  };

  return (
    <Card className="relative hover:shadow-lg transition-shadow duration-200" data-testid={`card-model-${model.id}`}>
      <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg" data-testid={`badge-rank-${model.id}`}>
        {displayRank}
      </div>
      
      {model.isNew && (
        <Badge className="absolute top-4 right-4 bg-warning text-warning-foreground" data-testid={`badge-new-${model.id}`}>
          NEW
        </Badge>
      )}

      <CardContent className="pt-16 pb-6 px-6">
        <div className="mb-1">
          <span className="text-sm text-muted-foreground" data-testid={`text-brand-${model.id}`}>{model.brandName}</span>
        </div>
        <h3 className="text-xl font-bold mb-4 line-clamp-2" data-testid={`text-model-name-${model.id}`}>
          {model.modelName}
        </h3>

        <div className="mb-4">
          <span className="text-3xl font-bold" data-testid={`text-sales-${model.id}`}>{formatNumber(model.sales)}</span>
          <span className="text-lg text-muted-foreground ml-1">대</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <div className="text-sm text-muted-foreground">전월대비</div>
            <div className={`flex items-center gap-1 font-semibold ${isPositive ? "text-success" : isNegative ? "text-destructive" : "text-muted-foreground"}`} data-testid={`text-mom-abs-${model.id}`}>
              {isPositive && <TrendingUp className="w-4 h-4" />}
              {isNegative && <TrendingDown className="w-4 h-4" />}
              {!isPositive && !isNegative && <Minus className="w-4 h-4" />}
              <span>{formatChange(model.momAbs)}대</span>
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-sm text-muted-foreground">증감률</div>
            <div className={`font-semibold ${isPositive ? "text-success" : isNegative ? "text-destructive" : "text-muted-foreground"}`} data-testid={`text-mom-pct-${model.id}`}>
              {formatPercent(model.momPct)}
            </div>
          </div>

          <div className="space-y-1 col-span-2">
            <div className="text-sm text-muted-foreground">랭크 변화</div>
            <div className={`flex items-center gap-1 font-semibold ${rankUp ? "text-success" : rankDown ? "text-destructive" : "text-muted-foreground"}`} data-testid={`text-rank-change-${model.id}`}>
              {rankUp && <TrendingUp className="w-4 h-4" />}
              {rankDown && <TrendingDown className="w-4 h-4" />}
              {model.rankChange === null ? (
                <span>신규 진입</span>
              ) : model.rankChange === 0 ? (
                <span>변동 없음</span>
              ) : (
                <span>
                  {model.rankChange > 0 ? "↑" : "↓"}{Math.abs(model.rankChange)}위
                </span>
              )}
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-0 px-6 pb-6">
        <Button
          variant="outline"
          className="w-full gap-2"
          asChild
          data-testid={`button-danawa-link-${model.id}`}
        >
          <a href={model.danawaLink} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-4 h-4" />
            다나와 원문 보기
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
