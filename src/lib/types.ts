import 'next-auth';
import 'next-auth/jwt';

export type ComponentCategory = {
  id: string;
  name: string;
  icon: string;
};

export type Component = {
  id: string;
  name: string;
  price: number;
  type: ComponentType;
  socket: string | null;
};

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string;
  }
}

export type ComponentType =
  | 'cpu'
  | 'gpu'
  | 'ram'
  | 'ssd'
  | 'motherboard'
  | 'psu'
  | 'case'
  | 'cooler';

export const categoryIdToDbType: Record<string, ComponentType> = {
  cpu: 'cpu',
  gpu: 'gpu',
  ram: 'ram',
  storage: 'ssd',
  motherboard: 'motherboard',
  psu: 'psu',
  case: 'case',
  cooling: 'cooler',
};

export const dbTypeToCategoryId: Record<ComponentType, string> = {
  cpu: 'cpu',
  gpu: 'gpu',
  ram: 'ram',
  ssd: 'storage',
  motherboard: 'motherboard',
  psu: 'psu',
  case: 'case',
  cooler: 'cooling',
};

export type PopularBuild = {
  id: string;
  name: string;
  totalPrice: number;
  userId: string;
  isPublic: boolean;
  createdAt: Date;
  likesCount: number;
  user: {
    id: string;
    name: string | null;
    email: string;
  };
  components: {
    component: {
      id: string;
      name: string;
      type: string;
      price: number;
    };
  }[];
};
