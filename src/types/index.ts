export type UserRole = 'Customer' | 'Agent' | 'Admin';

export type TicketStatus = 'New' | 'Open' | 'Pending' | 'Resolved' | 'Closed' | 'Reopened';
export type TicketPriority = 'Low' | 'Medium' | 'High' | 'Urgent';

export interface Attachment {
  id: string;
  fileName: string;
}

export interface Comment {
  id: string;
  ticketId: string;
  authorId: string;
  message: string;
  createdAt: string;
  attachments: Attachment[];
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  categoryId: string;
  createdAt: string;
  updatedAt: string;
  customerId: string;
  assignedAgentId: string | null;
  attachments: Attachment[];
}

export interface Category {
  id: string;
  name: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  active: boolean;
}

export interface ResolutionStat {
  date: string;
  avgHours: number;
}
