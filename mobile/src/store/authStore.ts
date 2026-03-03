import { create } from "zustand";

export type Gender = "male" | "female" | "other";
export type ActivityLevel = "no_exercise" | "lightly_active" | "moderately_active" | "very_active";
export type GoalType = "gain" | "lose" | "maintain";
export type TimeReach = "slow_and_steady" | "recommended" | "fast_track";
export type DietType = "vegan" | "vegetarian" | "non_vegetarian" | "eggetarian";
export type AuthProvider = "email" | "google" | "other";

export type OnboardingData = {
  name: string;
  email: string;
  authProvider: AuthProvider;
  gender: Gender;
  activityLevel: ActivityLevel;
  dob: string;
  heightCm: number;
  weightKg: number;
  goal: GoalType;
  desiredWeightKg: number;
  timeReach: TimeReach;
  diet: DietType;
};

export type UserAccount = OnboardingData & {
  onboardingCompleted: boolean;
  password?: string;
};

type EmailLoginStatus = "success" | "not_found" | "invalid_password";
type SocialLoginStatus = "existing_user" | "new_user";

type AuthState = {
  users: Record<string, UserAccount>;
  currentUserEmail: string | null;
  onboardingDraft: Partial<OnboardingData> | null;
  logout: () => void;
  loginWithEmail: (email: string, password: string) => EmailLoginStatus;
  loginWithSocial: (profile: { email: string; name: string; provider: "google" | "other" }) => SocialLoginStatus;
  beginOnboarding: (prefill: Partial<OnboardingData>) => void;
  updateOnboarding: (patch: Partial<OnboardingData>) => void;
  completeOnboarding: () => boolean;
};

const seedUsers: Record<string, UserAccount> = {
  "demo@nutriapp.com": {
    name: "Demo User",
    email: "demo@nutriapp.com",
    authProvider: "email",
    gender: "male",
    activityLevel: "moderately_active",
    dob: "1995-04-10",
    heightCm: 175,
    weightKg: 72,
    goal: "maintain",
    desiredWeightKg: 72,
    timeReach: "recommended",
    diet: "vegetarian",
    onboardingCompleted: true,
    password: "123456",
  },
  "alex.google@example.com": {
    name: "Alex G",
    email: "alex.google@example.com",
    authProvider: "google",
    gender: "other",
    activityLevel: "lightly_active",
    dob: "1998-08-21",
    heightCm: 168,
    weightKg: 64,
    goal: "maintain",
    desiredWeightKg: 64,
    timeReach: "recommended",
    diet: "eggetarian",
    onboardingCompleted: true,
  },
};

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export const useAuthStore = create<AuthState>((set, get) => ({
  users: seedUsers,
  currentUserEmail: null,
  onboardingDraft: null,
  logout: () => {
    set({ currentUserEmail: null, onboardingDraft: null });
  },
  loginWithEmail: (email, password) => {
    const normalizedEmail = normalizeEmail(email);
    const user = get().users[normalizedEmail];

    if (!user) {
      return "not_found";
    }
    if (user.password !== password) {
      return "invalid_password";
    }

    set({ currentUserEmail: normalizedEmail, onboardingDraft: null });
    return "success";
  },
  loginWithSocial: (profile) => {
    const normalizedEmail = normalizeEmail(profile.email);
    const user = get().users[normalizedEmail];

    if (user?.onboardingCompleted) {
      set({ currentUserEmail: normalizedEmail, onboardingDraft: null });
      return "existing_user";
    }

    set({
      onboardingDraft: {
        email: normalizedEmail,
        name: profile.name,
        authProvider: profile.provider,
      },
    });
    return "new_user";
  },
  beginOnboarding: (prefill) => {
    set({ onboardingDraft: { ...prefill } });
  },
  updateOnboarding: (patch) => {
    const current = get().onboardingDraft ?? {};
    set({ onboardingDraft: { ...current, ...patch } });
  },
  completeOnboarding: () => {
    const draft = get().onboardingDraft;
    if (
      !draft?.name ||
      !draft.email ||
      !draft.authProvider ||
      !draft.gender ||
      !draft.activityLevel ||
      !draft.dob ||
      typeof draft.heightCm !== "number" ||
      typeof draft.weightKg !== "number" ||
      !draft.goal ||
      typeof draft.desiredWeightKg !== "number" ||
      !draft.timeReach ||
      !draft.diet
    ) {
      return false;
    }

    const email = normalizeEmail(draft.email);
    const user: UserAccount = {
      name: draft.name,
      email,
      authProvider: draft.authProvider,
      gender: draft.gender,
      activityLevel: draft.activityLevel,
      dob: draft.dob,
      heightCm: draft.heightCm,
      weightKg: draft.weightKg,
      goal: draft.goal,
      desiredWeightKg: draft.desiredWeightKg,
      timeReach: draft.timeReach,
      diet: draft.diet,
      onboardingCompleted: true,
    };

    set((state) => ({
      users: { ...state.users, [email]: user },
      currentUserEmail: email,
      onboardingDraft: null,
    }));
    return true;
  },
}));
