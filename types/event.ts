export type EventCategory =
  | 'Talk'
  | 'Workshop'
  | 'Club'
  | 'Exam'
  | 'Other';

export interface CampusEvent {
  id: string;
  title: string;
  description: string;
  category: EventCategory;
  startDateTime: string; // ISO 8601
  endDateTime?: string;  // ISO 8601
  locationName: string;
  locationAddress?: string;
  organizerName: string;
  capacity?: number;
  registeredCount: number;
  imageUrl?: string;
  tags?: string[]; // stored as JSON string in SQLite
  createdAt: string; // ISO 8601
}

export type CreateEventInput = Omit<CampusEvent, 'id' | 'registeredCount' | 'createdAt'>;
export type UpdateEventInput = Partial<CreateEventInput>;
