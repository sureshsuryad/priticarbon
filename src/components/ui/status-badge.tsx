import {
  LEAD_STATUS_LABELS,
  LEAD_TYPE_LABELS,
  PROJECT_STATUS_LABELS,
  type LeadStatus,
  type LeadType,
  type ProjectStatus,
} from "@/lib/constants";
import { Badge, type BadgeTone } from "./badge";

const leadTones: Record<LeadStatus, BadgeTone> = {
  new: "blue",
  under_review: "amber",
  not_qualified: "neutral",
  contact_requested: "amber",
  in_discussion: "purple",
  opportunity: "green",
  proposal: "green",
  won: "green",
  lost: "red",
  on_hold: "neutral",
};

const projectTones: Record<ProjectStatus, BadgeTone> = {
  potential: "neutral",
  feasibility_review: "amber",
  under_development: "amber",
  submitted_for_validation: "blue",
  validated: "blue",
  registered: "purple",
  verified: "green",
  credits_issued: "green",
  retired: "neutral",
};

const typeTones: Record<LeadType, BadgeTone> = {
  general: "neutral",
  corporate: "blue",
  project: "green",
  buyer: "purple",
  supplier: "amber",
};

export const LeadStatusBadge = ({ status }: { status: LeadStatus }) => (
  <Badge tone={leadTones[status]}>{LEAD_STATUS_LABELS[status]}</Badge>
);
export const ProjectStatusBadge = ({ status }: { status: ProjectStatus }) => (
  <Badge tone={projectTones[status]}>{PROJECT_STATUS_LABELS[status]}</Badge>
);
export const LeadTypeBadge = ({ type }: { type: LeadType }) => (
  <Badge tone={typeTones[type]}>{LEAD_TYPE_LABELS[type]}</Badge>
);
