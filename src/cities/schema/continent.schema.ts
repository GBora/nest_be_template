import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ContinentDocument = HydratedDocument<Continent>;

@Schema()
export class Continent {
  @Prop()
  ID: string;

  @Prop()
  LABEL: string;
}

export const ContinentSchema = SchemaFactory.createForClass(Continent);
