export type RiskStatus = "High" | "Medium" | "Low";
export type ApprovalStatus = "Approved" | "Under Review" | "Banned";
export type AllowedDataType = "Public Data Only" | "Internal Non-Sensitive" | "Confidential Allowed" | "PII Allowed";

export type DeploymentType = "SaaS" | "API" | "Self-Hosted";

export interface AITool {
  id: string;
  name: string;
  vendor: string;
  owner: string;
  status: ApprovalStatus;
  allowedData: AllowedDataType;
  risk: RiskStatus;
  purpose: string;
  limitations: string;
  dataSources: string;
  useCases: string[];
  deploymentType?: DeploymentType;
  lastAudited?: string;
  activeUsers?: number;
}

export interface Alert {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  status: "Flagged" | "Blocked";
}
