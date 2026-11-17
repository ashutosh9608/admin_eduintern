// src/feature/admin/types/admin.types.ts

export interface UniversityStat {
  _id: string;
  count: number;
  totalAmount: number;
  avgAmount?: number;
}

export interface CollegeStat {
  _id: string;
  count: number;
  totalAmount: number;
  avgAmount?: number;
  minAmount?: number;
  maxAmount?: number;
}

export interface AmountStat {
  minAmount: number;
  maxAmount: number;
  avgAmount: number;
  totalAmount: number;
  count: number;
  medianAmount: number;
}

export interface AmountRange {
  _id: string;
  count: number;
  totalAmount: number;
  minAmount?: number;
  maxAmount?: number;
  avgAmount?: number;
}

export interface PaymentMethodStat {
  _id: string;
  count: number;
  totalAmount: number;
  avgAmount?: number;
}

export interface DailyData {
  _id: string;
  registrations: number;
  paidStudents: number;
  revenue: number;
}

export interface AdminStats {
  totalStudents: number;
  paidStudents: number;
  unpaidStudents: number;

  dailyRegistrations: number;
  dailyPaid: number;
  dailyRevenue: number;

  razorpayStudents: number;
  cashStudents: number;
  razorpayRevenue: number;
  cashRevenue: number;
  totalRevenue: number;

  last7DaysRegistrations: number;
  last7DaysPaid: number;
  last7DaysRevenue: number;
  last30DaysRegistrations: number;
  last30DaysPaid: number;
  last30DaysRevenue: number;
  lastYearRegistrations: number;
  lastYearPaid: number;
  lastYearRevenue: number;

  studentsByUniversity: UniversityStat[];
  studentsByCollege: CollegeStat[];

  totalAgents: number;
  totalAgentReferrals: number;
  totalPaidAgentReferrals: number;
  totalAgentCommission: number;
  totalAgentRevenue: number;

  dailyData: DailyData[];
  paymentMethodDistribution: PaymentMethodStat[];

  amountStats: AmountStat;
  amountRanges: AmountRange[];
  sessions?: string[];
}

export interface TopicProgressItem {
  topic: string;
  completed?: boolean;
  assessmentDone?: boolean;
  assessmentScore?: number | string;
  grade?: string;
  completedAt?: string | Date;
  certificateIssued?: boolean;
  certificateId?: string;
  certificateIssuedAt?: string | Date;
  attendance?: any;
}

export interface StudentPayment {
  status?: string;
  amount?: number;
  paymentId?: string;
  orderId?: string;
  method?: string;
  paidAt?: string | Date;
}

export interface StudentReferral {
  agentCode?: string;
  agentId?: string;
}

export interface Student {
  _id: string;
  fullName: string;
  email: string;
  rollNumber: string;
  universityRegistrationNumber?: string;
  contactNumber: string;
  gender?: string;
  parentName?: string;
  collegeName?: string;
  universityName?: string;
  degree?: string;
  department?: string;
  majorSubject?: string;
  classSemester?: string;
  session?: string;
  internshipTopic?: string;
  hasPaid?: boolean;
  payment?: StudentPayment;
  topicProgress?: TopicProgressItem[];
  referral?: StudentReferral;
  password?: string;
  internshipStart?: string | Date;
  internshipEnd?: string | Date;
  emergencyContactName?: string;
  emergencyContactNumber?: string;
  emergencyRelation?: string;
  totalExamAttempts?: number;
  createdAt: string;
  updatedAt?: string;
}

export interface UniqueFilterOptions {
  colleges: string[];
  universities: string[];
  topics: string[];
  feedback: string[];
  semesters: string[];
  agents: string[];
  sessions: string[];
  amounts: (string | number)[];
  grades: string[];
}

export interface FilterStats {
  genders: Record<string, number>;
  paymentStatus: Record<string, number>;
  certificates: Record<string, number>;
}

export interface StudentsResponse {
  ok: boolean;
  students: Student[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface Faculty {
  _id: string;
  fullName: string;
  email: string;
  contactNumber: string;
  assignedTopic: string;
  isActive: boolean;
  totalVideos?: number;
  liveVideos?: number;
  password?: string;
  createdAt?: string;
}

export interface Agent {
  _id: string;
  fullName: string;
  email: string;
  contactNumber: string;
  agentCode: string;
  commissionRate: number;
  totalReferrals: number;
  totalPaidReferrals: number;
  totalCommissionEarned: number;
  totalCommissionPaid: number;
  isActive: boolean;
  createdAt: string;
}

export interface Video {
  _id: string;
  title: string;
  description: string;
  youtubeUrl: string;
  topic: string;
  isLive: boolean;
  createdAt: string;
}

export interface CashPayment {
  studentId: string;
  studentName: string;
  email: string;
  rollNumber: string;
  organizationRegNo?: string;
  contactNumber: string;
  amount: number;
  orderId?: string;
  paymentId?: string;
  status: "pending" | "paid" | "failed";
  createdAt: string;
  approvedAt?: string;
}

export interface StudentFilterParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  search?: string;
  paymentFilter?: string;
  genderFilter?: string;
  collegeFilter?: string;
  universityFilter?: string;
  topicFilter?: string;
  feedbackFilter?: string;
  semesterFilter?: string;
  agentFilter?: string;
  sessionFilter?: string;
  gradeFilter?: string;
  certificateFilter?: string;
  passFailFilter?: string;
  amountFilter?: string;
  dateFrom?: string;
  dateTo?: string;
}

