import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Nation } from "@shared/schema";

interface FilterPanelProps {
  month: string;
  nation: Nation;
  minSales: number;
  excludeNew: boolean;
  availableMonths: string[];
  onMonthChange: (month: string) => void;
  onNationChange: (nation: Nation) => void;
  onMinSalesChange: (value: number) => void;
  onExcludeNewChange: (value: boolean) => void;
}

export function FilterPanel({
  month,
  nation,
  minSales,
  excludeNew,
  availableMonths,
  onMonthChange,
  onNationChange,
  onMinSalesChange,
  onExcludeNewChange,
}: FilterPanelProps) {
  const formatMonth = (m: string) => {
    const parts = m.split("-");
    if (parts.length >= 2) {
      return `${parts[0]}년 ${parseInt(parts[1])}월`;
    }
    return m;
  };

  return (
    <div className="sticky top-16 z-40 bg-card border border-card-border rounded-lg p-6 mb-8">
      <div className="flex flex-col lg:flex-row gap-6 lg:items-end flex-wrap">
        <div className="flex flex-col gap-2 min-w-[160px]">
          <Label htmlFor="month-select" className="text-sm font-medium">
            기간 선택
          </Label>
          <Select value={month} onValueChange={onMonthChange}>
            <SelectTrigger id="month-select" data-testid="select-month">
              <SelectValue placeholder="월 선택" />
            </SelectTrigger>
            <SelectContent>
              {availableMonths.map((m) => (
                <SelectItem key={m} value={m} data-testid={`option-month-${m}`}>
                  {formatMonth(m)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2 min-w-[160px]">
          <Label className="text-sm font-medium">시장 구분</Label>
          <div className="flex gap-2">
            <Button
              variant={nation === "domestic" ? "default" : "secondary"}
              onClick={() => onNationChange("domestic")}
              data-testid="button-nation-domestic"
            >
              국산
            </Button>
            <Button
              variant={nation === "export" ? "default" : "secondary"}
              onClick={() => onNationChange("export")}
              data-testid="button-nation-export"
            >
              수입
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-2 flex-1 min-w-[200px] max-w-[300px]">
          <Label htmlFor="min-sales-slider" className="text-sm font-medium">
            최소 판매량: {minSales.toLocaleString()}대 이상
          </Label>
          <Slider
            id="min-sales-slider"
            value={[minSales]}
            onValueChange={(values) => onMinSalesChange(values[0])}
            min={0}
            max={1000}
            step={50}
            className="w-full"
            data-testid="slider-min-sales"
          />
        </div>

        <div className="flex items-center gap-2">
          <Switch
            id="exclude-new"
            checked={excludeNew}
            onCheckedChange={onExcludeNewChange}
            data-testid="switch-exclude-new"
          />
          <Label htmlFor="exclude-new" className="text-sm font-medium cursor-pointer">
            신규 진입 제외
          </Label>
        </div>
      </div>
    </div>
  );
}
