export interface Wish {
  id: string;
  name: string;
  relation: string;
  message: string;
  timestamp: string;
  likes: number;
}

export interface RSVPData {
  name: string;
  attendance: 'yes' | 'no' | '';
  guests: number;
  message: string;
}
