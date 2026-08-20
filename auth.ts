import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { prisma } from '@/lib/db';
import bcrypt from 'bcryptjs';

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: process.env.NODE_ENV !== 'production',
  secret: process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET,

  providers: [
    Credentials({
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Пароль', type: 'password' },
      },

      async authorize(credentials) {
        try {
          const email = credentials?.email;
          const password = credentials?.password;

          if (
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            !email ||
            !password
          ) {
            return null;
          }

          const normalizedEmail = email.trim().toLowerCase();

          const user = await prisma.user.findUnique({
            where: { email: normalizedEmail },
          });

          if (!user?.password) {
            console.warn(
              `Неудачная попытка входа: ${normalizedEmail} (пользователь не найден)`,
            );
            return null;
          }

          const valid = await bcrypt.compare(password, user.password);

          if (!valid) {
            console.warn(
              `Неудачная попытка входа: ${normalizedEmail} (неверный пароль)`,
            );
            return null;
          }

          return {
            id: user.id,
            email: user.email,
            name: user.name,
          };
        } catch (error) {
          console.error('Ошибка в authorize:', error);
          return null;
        }
      },
    }),
  ],

  session: {
    strategy: 'jwt',
    maxAge: 7 * 24 * 60 * 60,
  },

  pages: {
    signIn: '/login',
    error: '/login',
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.email = user.email;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.id) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },
});
