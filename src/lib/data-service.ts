import { collection, doc, getDoc, getDocs, orderBy, query, setDoc, deleteDoc, updateDoc, onSnapshot } from "firebase/firestore";
import { db, auth } from "./firebase";
import { useState, useEffect } from "react";
import { portfolioItems as defaultPortfolio, testimonials as defaultTestimonials, packages as defaultPackages } from "../data";

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth?.currentUser?.uid || null,
      email: auth?.currentUser?.email || null,
      emailVerified: auth?.currentUser?.emailVerified || null,
      isAnonymous: auth?.currentUser?.isAnonymous || null,
      tenantId: auth?.currentUser?.tenantId || null,
      providerInfo: auth?.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  link?: string;
  tags?: string[];
  imageUrl?: string;
  thumbnailHtml?: string;
  thumbnailMode?: "image" | "html" | "url";
  thumbnailScaleDesktop?: boolean;
  order: number;
  createdAt: number;
}

export interface Testimonial {
  id: string;
  client: string;
  business: string;
  quote: string;
  createdAt: number;
}

export interface Package {
  id: string;
  name: string;
  price: string;
  description?: string;
  features?: string[];
  order: number;
}

export interface SiteSettings {
  aboutBio: string;
  homeHeroTitle?: string;
  homeHeroSubtitle?: string;
  homeAboutHeading?: string;
  homeAboutText?: string;
  contactEmail?: string;
  contactLocation?: string;
  contactPhone?: string;
  contactPromise?: string;
}

export interface Subscriber {
  id: string;
  email: string;
  subscribedAt: number;
}

export function useAppData() {
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [packages, setPackages] = useState<Package[]>([]);
  const [settings, setSettings] = useState<SiteSettings>({ aboutBio: "" });
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState(true);
  const [initialLoadDone, setInitialLoadDone] = useState(false);

  useEffect(() => {
    const unsubPortfolio = onSnapshot(
      query(collection(db, "portfolio"), orderBy("order")),
      (snap) => {
        if (snap.empty && !initialLoadDone) {
          setPortfolio(defaultPortfolio.map((p, i) => ({ ...p, id: `def-${i}`, order: i, createdAt: Date.now() })));
        } else {
          setPortfolio(snap.docs.map(d => ({ id: d.id, ...d.data() } as PortfolioItem)));
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, "portfolio");
      }
    );

    const unsubTestimonials = onSnapshot(
      query(collection(db, "testimonials"), orderBy("createdAt", "desc")),
      (snap) => {
        if (snap.empty && !initialLoadDone) {
          setTestimonials(defaultTestimonials.map((t, i) => ({ ...t, id: `def-${i}`, createdAt: Date.now() - i })));
        } else {
          setTestimonials(snap.docs.map(d => ({ id: d.id, ...d.data() } as Testimonial)));
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, "testimonials");
      }
    );

    const unsubPackages = onSnapshot(
      query(collection(db, "packages"), orderBy("order")),
      (snap) => {
        if (snap.empty) {
          setPackages(defaultPackages.map((p, i) => ({ id: p.name.toLowerCase().replace(/\s+/g, '-'), ...p, order: i })));
        } else {
          setPackages(snap.docs.map(d => ({ id: d.id, ...d.data() } as Package)));
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, "packages");
      }
    );

    const unsubSubscribers = onSnapshot(
      query(collection(db, "subscribers"), orderBy("subscribedAt", "desc")),
      (snap) => {
        setSubscribers(snap.docs.map(d => ({ id: d.id, ...d.data() } as Subscriber)));
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, "subscribers");
      }
    );

    const cleanAgeCopy = (val?: string) => {
      if (!val) return val;
      return val
        .replace(/I['’]?m a 14[- ]year[- ]old developer based in Stowmarket, Suffolk\./gi, "I'm a web developer based in Stowmarket, Suffolk.")
        .replace(/14[- ]year[- ]old\s*/gi, "")
        .replace(/I['’]?m 14 years old and\s*/gi, "I'm ")
        .replace(/Being 14,\s*/gi, "");
    };

    const unsubSettings = onSnapshot(
      doc(db, "settings", "global"),
      (snap) => {
        if (snap.exists()) {
          const raw = snap.data() as SiteSettings;
          setSettings({
            ...raw,
            aboutBio: cleanAgeCopy(raw.aboutBio) || "",
            homeAboutText: cleanAgeCopy(raw.homeAboutText),
            contactPhone: cleanAgeCopy(raw.contactPhone),
          });
        } else {
          setSettings({ aboutBio: "" });
        }
        setLoading(false);
        setInitialLoadDone(true);
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, "settings/global");
      }
    );

    return () => {
      unsubPortfolio();
      unsubTestimonials();
      unsubPackages();
      unsubSubscribers();
      unsubSettings();
    };
  }, [initialLoadDone]);

  return { portfolio, testimonials, packages, settings, subscribers, loading };
}
