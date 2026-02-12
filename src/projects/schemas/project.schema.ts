import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ProjectType } from '../../common/enums/project-type.enum';

@Schema({ timestamps: true })
export class Project extends Document {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  description: string;

  @Prop({ enum: ProjectType, required: true })
  type: ProjectType;

  @Prop([String])
  technologies: string[];

  @Prop()
  imageUrl?: string;

  @Prop()
  demoUrl?: string;

  @Prop()
  githubUrl?: string;

  @Prop({ default: true })
  isActive: boolean;

  @Prop()
  startDate?: Date;

  @Prop()
  endDate?: Date;
}

export const ProjectSchema = SchemaFactory.createForClass(Project);
