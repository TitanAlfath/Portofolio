import { Experience, Project, UserProfile } from '../types/index.js';

export const DEFAULT_HERO_QUOTE = 'Turning ideas into powerful digital experiences.';

export interface ComputedHeroStats {
  yearsExperience: string;
  projectsCompleted: string;
  happyClients: string;
  autoYearsExperience: string;
  autoProjectsCompleted: string;
  autoHappyClients: string;
  rawCompletedProjectsCount: number;
  rawExperienceMonths: number;
  rawUniqueClientsCount: number;
}

/**
 * Parse date string (YYYY-MM, YYYY-MM-DD, YYYY, or natural date) into a 0-based month index (year * 12 + monthIndex).
 */
export function parseYearMonth(dateStr?: string, now = new Date()): number | null {
  if (!dateStr) return null;
  const trimmed = dateStr.trim();
  if (!trimmed) return null;

  const lower = trimmed.toLowerCase();
  if (lower === 'present' || lower === 'sekarang' || lower === 'current') {
    return now.getFullYear() * 12 + now.getMonth();
  }

  const ymMatch = trimmed.match(/^(\d{4})-(\d{1,2})(?:-\d{1,2})?$/);
  if (ymMatch) {
    const year = parseInt(ymMatch[1], 10);
    const month = Math.min(12, Math.max(1, parseInt(ymMatch[2], 10)));
    return year * 12 + (month - 1);
  }

  const yearMatch = trimmed.match(/^(\d{4})$/);
  if (yearMatch) {
    return parseInt(yearMatch[1], 10) * 12;
  }

  const parsed = new Date(trimmed);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.getFullYear() * 12 + parsed.getMonth();
  }

  return null;
}

/**
 * Calculate total unique months of experience by merging overlapping intervals.
 */
export function calculateExperienceMonths(experiences: Experience[], now = new Date()): number {
  const nowMonth = now.getFullYear() * 12 + now.getMonth();
  const intervals: Array<[number, number]> = [];

  for (const exp of experiences) {
    if (exp.isPublished === false) continue;
    const start = parseYearMonth(exp.startDate, now);
    if (start === null) continue;

    const parsedEnd = exp.isCurrent || !exp.endDate?.trim()
      ? nowMonth
      : (parseYearMonth(exp.endDate, now) ?? nowMonth);
    const end = Math.max(start, parsedEnd);
    intervals.push([start, end]);
  }

  if (intervals.length === 0) return 0;

  intervals.sort((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));

  const merged: Array<[number, number]> = [intervals[0]];
  for (let i = 1; i < intervals.length; i++) {
    const [start, end] = intervals[i];
    const last = merged[merged.length - 1];
    if (start <= last[1] + 1) {
      last[1] = Math.max(last[1], end);
    } else {
      merged.push([start, end]);
    }
  }

  return merged.reduce((total, [start, end]) => total + (end - start + 1), 0);
}

export function formatYearsFromMonths(totalMonths: number): string {
  if (totalMonths <= 0) return '0';
  if (totalMonths < 12) return '<1';
  return `${Math.floor(totalMonths / 12)}+`;
}

/**
 * Compute hero stats automatically from CMS Projects & Experiences,
 * while supporting manual overrides and fallback values in UserProfile.heroStats.
 */
export function computeHeroStats(
  profile: UserProfile,
  projects: Project[],
  experiences: Experience[],
  now = new Date(),
): ComputedHeroStats {
  const publishedProjects = projects.filter((p) => p.isPublished !== false);
  const completedProjects = publishedProjects.filter((p) => p.status !== 'In Development');
  const rawCompletedProjectsCount = completedProjects.length;
  const autoProjectsCompleted = rawCompletedProjectsCount > 0 ? `${rawCompletedProjectsCount}+` : '0';

  const rawExperienceMonths = calculateExperienceMonths(experiences, now);
  const autoYearsExperience = formatYearsFromMonths(rawExperienceMonths);

  const clientSet = new Set(
    publishedProjects
      .map((p) => p.clientName?.trim())
      .filter((name): name is string => Boolean(name))
      .map((name) => name.toLowerCase()),
  );
  const rawUniqueClientsCount = clientSet.size;
  const manualClients = profile.heroStats?.happyClients?.trim() || '';
  const autoHappyClients = rawUniqueClientsCount > 0
    ? `${rawUniqueClientsCount}+`
    : (manualClients || '0');

  const mode = profile.heroStats?.mode || 'auto';
  const manualYears = profile.heroStats?.yearsExperience?.trim() || '';
  const manualProjects = profile.heroStats?.projectsCompleted?.trim() || '';

  const yearsExperience = mode === 'manual' && manualYears
    ? manualYears
    : (rawExperienceMonths > 0 ? autoYearsExperience : (manualYears || '0'));

  const projectsCompleted = mode === 'manual' && manualProjects
    ? manualProjects
    : (rawCompletedProjectsCount > 0 ? autoProjectsCompleted : (manualProjects || '0'));

  const happyClients = mode === 'manual' && manualClients
    ? manualClients
    : autoHappyClients;

  return {
    yearsExperience,
    projectsCompleted,
    happyClients,
    autoYearsExperience,
    autoProjectsCompleted,
    autoHappyClients,
    rawCompletedProjectsCount,
    rawExperienceMonths,
    rawUniqueClientsCount,
  };
}
