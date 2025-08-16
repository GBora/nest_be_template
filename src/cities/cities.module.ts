import { Module } from '@nestjs/common';
import { CitiesController } from './cities.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Continent, ContinentSchema } from './schema/continent.schema';
import { ContinentService } from './services/continent.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Continent.name, schema: ContinentSchema },
    ]),
  ],
  controllers: [CitiesController],
  providers: [ContinentService],
})
export class CitiesModule {}
