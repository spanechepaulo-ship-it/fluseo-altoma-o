
export interface BotConfig {
  id: string;
  name: string;
  triggerKeywords: string[];
  systemInstruction: string;
  isActive: boolean;
}

export interface Campaign {
  id: string;
  name: string;
  message: string;
  status: 'draft' | 'scheduled' | 'sending' | 'completed';
  sentCount: number;
  totalCount: number;
  createdAt: string;
}

export interface Appointment {
  id: string;
  customerName: string;
  customerPhone: string;
  dateTime: string;
  status: 'pending' | 'confirmed' | 'cancelled';
}

export type FunnelStepType = 'message' | 'question' | 'condition' | 'wait' | 'action';

export interface FunnelBranch {
  id: string;
  label: string;
  targetStepId: string | null;
}

export interface FunnelStep {
  id: string;
  type: FunnelStepType;
  title: string;
  content: string;
  config?: any;
  branches?: FunnelBranch[];
  nextStepId?: string | null;
  position?: { x: number; y: number };
}

export interface Funnel {
  id: string;
  name: string;
  description: string;
  steps: FunnelStep[];
  isActive: boolean;
}

export interface MessageLog {
  id: string;
  sender: string;
  content: string;
  timestamp: string;
  type: 'inbound' | 'outbound';
}
