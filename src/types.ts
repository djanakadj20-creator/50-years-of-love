export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface Wish {
  id: string;
  name: string;
  relation: string; // 'Family', 'Friend', 'Colleague', etc.
  message: string;
  attendance: 'attending' | 'not_attending' | 'uncertain';
  timestamp: string;
  guestsCount?: number;
  hidden?: boolean; // If true, hide from the public guestbook wall
}

export interface RSVPResponse {
  name: string;
  attendance: 'attending' | 'not_attending';
  guestsCount: number;
  message: string;
}
