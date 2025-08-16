import { Controller, Get } from '@nestjs/common';
import { ContinentService } from './services/continent.service';

@Controller('cities')
export class CitiesController {
  constructor(private continentService: ContinentService) {}

  @Get('/continents')
  async getContinents(): Promise<any[]> {
    const result = await this.continentService.getAllContinents();
    return result;
  }
}
