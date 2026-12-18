import { type ObjectId } from 'mongoose';

export interface T {
  [key: string]: any;
}

export interface StatisticModifier {
  _id: ObjectId; // collection doc id
  targetKey: string; // memberProperties misol
  modifier: number; //  + 1
}
