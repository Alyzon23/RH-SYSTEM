import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Analytics } from './entities/analytics.entity';
import { TrackVisitDto } from './dto/track-visit.dto';

@Injectable()
export class AnalyticsService {
  constructor(@InjectRepository(Analytics) private analyticsRepository: Repository<Analytics>) {}

  async trackVisit(trackVisitDto: TrackVisitDto, ip: string, userAgent: string): Promise<Analytics> {
    const visit = this.analyticsRepository.create({ ...trackVisitDto, ip, userAgent });
    return this.analyticsRepository.save(visit);
  }

  async getStats() {
    const totalVisits = await this.analyticsRepository.count();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const visitsToday = await this.analyticsRepository.count({
      where: { createdAt: { $gte: today } as any },
    });

    const last7Days = new Date();
    last7Days.setDate(last7Days.getDate() - 7);
    
    const visitsLast7Days = await this.analyticsRepository.count({
      where: { createdAt: { $gte: last7Days } as any },
    });

    const pageViews = await this.analyticsRepository
      .createQueryBuilder('analytics')
      .select('analytics.page', 'page')
      .addSelect('COUNT(*)', 'count')
      .groupBy('analytics.page')
      .orderBy('count', 'DESC')
      .limit(10)
      .getRawMany();

    const dailyVisits = await this.analyticsRepository
      .createQueryBuilder('analytics')
      .select('DATE(analytics.createdAt)', 'date')
      .addSelect('COUNT(*)', 'count')
      .groupBy('DATE(analytics.createdAt)')
      .orderBy('date', 'DESC')
      .limit(30)
      .getRawMany();

    return { totalVisits, visitsToday, visitsLast7Days, pageViews, dailyVisits };
  }

  async getRecentVisits(limit: number = 50) {
    return this.analyticsRepository.find({
      order: { createdAt: 'DESC' },
      take: limit,
    });
  }
}
