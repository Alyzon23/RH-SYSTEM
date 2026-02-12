export interface AnalyticsVisit {
  id: string;
  page: string;
  referrer?: string;
  ip?: string;
  userAgent?: string;
  createdAt: string;
}

export interface TrackVisitRequest {
  page: string;
  referrer?: string;
}

export interface PageView {
  page: string;
  count: string;
}

export interface DailyVisit {
  date: string;
  count: string;
}

export interface AnalyticsStats {
  totalVisits: number;
  visitsToday: number;
  visitsLast7Days: number;
  pageViews: PageView[];
  dailyVisits: DailyVisit[];
}
