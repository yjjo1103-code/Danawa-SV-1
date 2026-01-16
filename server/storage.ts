import type { RadarModel, RadarResponse, Nation } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getRadarData(month?: string, nation?: Nation): Promise<RadarResponse>;
  getAvailableMonths(): Promise<string[]>;
}

function generateSampleData(): Map<string, Map<Nation, RadarModel[]>> {
  const data = new Map<string, Map<Nation, RadarModel[]>>();
  
  const months = ["2025-12-00", "2025-11-00", "2025-10-00"];
  const nations: Nation[] = ["domestic", "export"];
  
  const domesticBrands = [
    { brand: "현대", models: ["그랜저", "아반떼", "쏘나타", "싼타페", "투싼", "팰리세이드", "코나", "캐스퍼", "아이오닉5", "아이오닉6"] },
    { brand: "기아", models: ["쏘렌토", "카니발", "K5", "K8", "스포티지", "셀토스", "EV6", "니로", "모하비", "레이"] },
    { brand: "제네시스", models: ["G80", "GV80", "G90", "GV70", "GV60"] },
  ];

  const exportBrands = [
    { brand: "BMW", models: ["5시리즈", "3시리즈", "X5", "X3", "7시리즈", "i4", "iX"] },
    { brand: "벤츠", models: ["E클래스", "C클래스", "GLC", "GLE", "S클래스", "EQE", "EQS"] },
    { brand: "아우디", models: ["A6", "A4", "Q5", "Q7", "e-트론"] },
    { brand: "테슬라", models: ["모델Y", "모델3", "모델X", "모델S"] },
    { brand: "폭스바겐", models: ["티구안", "ID.4", "골프", "아테온"] },
  ];

  for (const month of months) {
    const nationMap = new Map<Nation, RadarModel[]>();
    
    for (const nation of nations) {
      const brands = nation === "domestic" ? domesticBrands : exportBrands;
      const models: RadarModel[] = [];
      
      let rank = 1;
      for (const brandData of brands) {
        for (const modelName of brandData.models) {
          const baseSales = Math.floor(Math.random() * 5000) + 500;
          const prevSales = Math.floor(Math.random() * 4500) + 400;
          const momAbs = baseSales - prevSales;
          const momPct = prevSales > 0 ? (momAbs / prevSales) * 100 : 0;
          const prevRank = Math.random() > 0.1 ? rank + Math.floor(Math.random() * 10) - 5 : null;
          const rankChange = prevRank !== null ? prevRank - rank : null;
          const isNew = prevRank === null;
          
          const score = 0.55 * (momAbs / 1000) + 0.35 * (momPct / 100) + 0.10 * ((rankChange ?? 0) / 10);

          models.push({
            id: randomUUID(),
            month,
            nation,
            rank,
            prevRank,
            modelName,
            brandName: brandData.brand,
            sales: baseSales,
            prevSales,
            momAbs,
            momPct: Math.min(momPct, 500),
            rankChange,
            score,
            danawaLink: `https://auto.danawa.com/auto/?Month=${month}&Nation=${nation === "domestic" ? "domestic" : "export"}&Tab=Model&Work=record`,
            isNew,
          });
          
          rank++;
        }
      }

      models.sort((a, b) => b.score - a.score);
      
      nationMap.set(nation, models);
    }
    
    data.set(month, nationMap);
  }
  
  return data;
}

export class MemStorage implements IStorage {
  private radarData: Map<string, Map<Nation, RadarModel[]>>;
  private availableMonths: string[];

  constructor() {
    this.radarData = generateSampleData();
    this.availableMonths = Array.from(this.radarData.keys()).sort().reverse();
  }

  async getRadarData(month?: string, nation: Nation = "domestic"): Promise<RadarResponse> {
    const targetMonth = month || this.availableMonths[0];
    const nationData = this.radarData.get(targetMonth);
    
    if (!nationData) {
      return {
        month: targetMonth,
        nation,
        models: [],
        availableMonths: this.availableMonths,
      };
    }

    const models = nationData.get(nation) || [];
    
    return {
      month: targetMonth,
      nation,
      models,
      availableMonths: this.availableMonths,
    };
  }

  async getAvailableMonths(): Promise<string[]> {
    return this.availableMonths;
  }
}

export const storage = new MemStorage();
