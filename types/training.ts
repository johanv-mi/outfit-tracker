export interface TrainingSession {
  _id?: string;
  date: string;
  weather: string;
  temperature: number;
  helmet: string;
  jacket: string;
  jersey: string;
  shorts: string;
  shoes: string;
  gloves: string;
  accessories: string;
  notes?: string | null;
  createdAt?: Date;
}
