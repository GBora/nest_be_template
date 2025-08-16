import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Continent } from '../schema/continent.schema';

@Injectable()
export class ContinentService {
  constructor(
    @InjectModel(Continent.name) private continentModel: Model<Continent>,
  ) {}

  async getAllContinents(): Promise<any[]> {
    let results = await this.continentModel.find().exec();
    return results;
  }
}
