import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import type { AuthenticatedRequest } from '../auth/interface/request.interface.js';
import { CategoryService } from './category.service.js';

@Controller('categories')
@UseGuards(AuthGuard('jwt'))
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Get('/account/:accontId')
  findBelongToAccount(
    @Param('accontId', ParseIntPipe) accontId: number,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.categoryService.findByAccountId(accontId);
  }
}
