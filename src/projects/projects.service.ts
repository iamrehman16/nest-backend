import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Project } from '../schemas/project.schema';

@Injectable()
export class ProjectsService {
  constructor(@InjectModel(Project.name) private projectModel: Model<Project>) {}

  private isValidObjectId(id: string): boolean {
    return Types.ObjectId.isValid(id);
  }

  async create(projectData: any, userId: string) {
    const project = new this.projectModel({ ...projectData, userId });
    return project.save();
  }

  async findAll(userId: string) {
    return this.projectModel.find({ userId });
  }

  async findOne(id: string, userId: string) {
    if (!this.isValidObjectId(id)) {
      throw new BadRequestException('Invalid project ID format');
    }

    const project = await this.projectModel.findOne({ _id: id, userId });
    if (!project) {
      throw new NotFoundException('Project not found');
    }
    return project;
  }

  async update(id: string, updateData: any, userId: string) {
    if (!this.isValidObjectId(id)) {
      throw new BadRequestException('Invalid project ID format');
    }

    const project = await this.projectModel.findOneAndUpdate(
      { _id: id, userId },
      updateData,
      { new: true }
    );
    
    if (!project) {
      throw new NotFoundException('Project not found');
    }
    return project;
  }

  async remove(id: string, userId: string) {
    if (!this.isValidObjectId(id)) {
      throw new BadRequestException('Invalid project ID format');
    }

    const project = await this.projectModel.findOneAndDelete({ _id: id, userId });
    if (!project) {
      throw new NotFoundException('Project not found');
    }
    return project;
  }
}