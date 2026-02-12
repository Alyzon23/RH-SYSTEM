import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Analytics extends Document {
  @Prop({ required: true })
  page: string;

  @Prop()
  ip: string;

  @Prop()
  userAgent: string;

  @Prop()
  country?: string;

  @Prop()
  city?: string;

  @Prop()
  referrer?: string;
}

export const AnalyticsSchema = SchemaFactory.createForClass(Analytics);
