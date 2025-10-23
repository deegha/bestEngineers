export interface TechStack {
  technology: string;
  yearsOfExperience: number;
  description: string;
}

export interface IEngineer {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  techStack: TechStack[];
  professionalSummary: string;
  location: {
    currentLocation: "Sri Lanka" | "India" | "Malaysia";
    wouldLikeToMigrate: boolean;
  };
  resume?: string;
  evaluation?: {
    score: number;
    aiSummary: string;
  };
}

interface IRecruiter {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  companyId: string;
}

export interface IUser {
  userId: string;
  type: "Engineer" | "Recruiter";
  onboarded: boolean;
  profile: IEngineer | IRecruiter;
}

export interface TEngineerInput extends IEngineer {
  createdDate: Date;
  userId: string;
}
