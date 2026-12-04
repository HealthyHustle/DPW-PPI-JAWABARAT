import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ActivityItem,
  DelegationPhoto,
  DpwMember,
  NewsItem,
  OrganizationConfig,
  PartnerItem,
  ProgramItem,
  RoadmapMilestone,
  StructureMember,
} from '../types';
import { ORGANIZATION_DATA } from '../data/organization';
import { STRUCTURE_MEMBERS } from '../data/structure';
import { DPW_MEMBERS } from '../data/members';
import { DOCUMENTATION_ITEMS } from '../data/documentation';
import { NEWS_ITEMS } from '../data/news';
import {
  LONG_TERM_PROGRAMS,
  ROADMAP_MILESTONES,
  SHORT_TERM_PROGRAMS,
} from '../data/programs';
import { DELEGATION_PHOTOS } from '../data/delegation';
import { PARTNER_SLOTS } from '../data/partners';

export interface SiteContentState {
  organization: OrganizationConfig;
  structure: StructureMember[];
  members: DpwMember[];
  documentation: ActivityItem[];
  news: NewsItem[];
  roadmapMilestones: RoadmapMilestone[];
  shortTermPrograms: ProgramItem[];
  longTermPrograms: ProgramItem[];
  delegation: DelegationPhoto[];
  partners: PartnerItem[];
}

function normalizeAssetPaths<T>(value: T): T {
  if (typeof value === 'string') {
    return (value.startsWith('/assets/') ? `.${value}` : value) as unknown as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => normalizeAssetPaths(item)) as unknown as T;
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = normalizeAssetPaths(v);
    }
    return out as T;
  }
  return value;
}

const DEFAULT_CONTENT: SiteContentState = normalizeAssetPaths({
  organization: ORGANIZATION_DATA,
  structure: STRUCTURE_MEMBERS,
  members: DPW_MEMBERS,
  documentation: DOCUMENTATION_ITEMS,
  news: NEWS_ITEMS,
  roadmapMilestones: ROADMAP_MILESTONES,
  shortTermPrograms: SHORT_TERM_PROGRAMS,
  longTermPrograms: LONG_TERM_PROGRAMS,
  delegation: DELEGATION_PHOTOS,
  partners: PARTNER_SLOTS,
});

const ContentContext = createContext<SiteContentState>(DEFAULT_CONTENT);

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [content, setContent] = useState<SiteContentState>(DEFAULT_CONTENT);

  useEffect(() => {
    let active = true;
    fetch('./konten-website.json', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((json: Partial<SiteContentState> | null) => {
        if (!active || !json || typeof json !== 'object') return;
        setContent((prev) =>
          normalizeAssetPaths({
            organization: json.organization
              ? {
                  ...prev.organization,
                  ...json.organization,
                  certificatePdf: {
                    ...prev.organization.certificatePdf,
                    ...(json.organization.certificatePdf || {}),
                  },
                  video: {
                    ...prev.organization.video,
                    ...(json.organization.video || {}),
                  },
                  contact: {
                    ...prev.organization.contact,
                    ...(json.organization.contact || {}),
                  },
                  synergy: json.organization.synergy
                    ? {
                        ...(prev.organization.synergy || {
                          targetEmail: '',
                          spreadsheetId: '',
                          spreadsheetUrl: '',
                          webhookUrl: '',
                          fields: [],
                        }),
                        ...json.organization.synergy,
                      }
                    : prev.organization.synergy,
                  socials: Array.isArray(json.organization.socials)
                    ? json.organization.socials
                    : prev.organization.socials,
                }
              : prev.organization,
            structure: Array.isArray(json.structure)
              ? json.structure
              : prev.structure,
            members: Array.isArray(json.members) ? json.members : prev.members,
            documentation: Array.isArray(json.documentation)
              ? json.documentation
              : prev.documentation,
            news: Array.isArray(json.news) ? json.news : prev.news,
            roadmapMilestones: Array.isArray(json.roadmapMilestones)
              ? json.roadmapMilestones
              : prev.roadmapMilestones,
            shortTermPrograms: Array.isArray(json.shortTermPrograms)
              ? json.shortTermPrograms
              : prev.shortTermPrograms,
            longTermPrograms: Array.isArray(json.longTermPrograms)
              ? json.longTermPrograms
              : prev.longTermPrograms,
            delegation: Array.isArray(json.delegation)
              ? json.delegation
              : prev.delegation,
            partners: Array.isArray(json.partners) ? json.partners : prev.partners,
          })
        );
      })
      .catch(() => {
        // Fallback smoothly to bundled DEFAULT_CONTENT if JSON fetch fails
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <ContentContext.Provider value={content}>{children}</ContentContext.Provider>
  );
};

export const useSiteContent = (): SiteContentState => useContext(ContentContext);
