import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dto/create-course.dto';
import type { CourseLevel } from './course.interface';

@Controller('courses')
export class CoursesController {
  constructor(
    private readonly coursesService: CoursesService,
  ) {}

  @Get()
  getAllCourses(@Query('level') level?: CourseLevel) {
    return this.coursesService.getAllCourses(level);
  }

  @Get('active')
  getActiveCourses() {
    return this.coursesService.getActiveCourses();
  }

  @Get('search')
  searchCourses(@Query('name') name?: string) {
    if (!name) {
      return [];
    }

    return this.coursesService.searchCourses(name);
  }

  @Get(':id')
  getOneCourse(@Param('id') id: string) {
    const course = this.coursesService.getOneCourse(
      Number(id),
    );

    if (!course) {
      throw new NotFoundException(
        'El curso con id ' + id + ' no existe',
      );
    }

    return course;
  }

  @Post()
  createCourse(@Body() body: CreateCourseDto) {
    return this.coursesService.createCourse(body);
  }
}