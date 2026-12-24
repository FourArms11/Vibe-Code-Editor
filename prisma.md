# Prisma and MongoDB

This project uses Prisma ORM 6.19 with MongoDB. Prisma ORM 7 does not currently
support MongoDB, so keep both Prisma packages on major version 6.

## Setup

Set `DATABASE_URL` in `.env` to your MongoDB connection string, then generate
the client:

```bash
npm run prisma:generate
```

For example:

```env
DATABASE_URL="mongodb://localhost:27017/mydb?replicaSet=rs0&directConnection=true"
```

The schema is [`prisma/schema.prisma`](./prisma/schema.prisma). The client is
shared from [`prisma/db.ts`](./prisma/db.ts):

```ts
import { db } from "@/prisma/db";

const user = await db.user.findUnique({
  where: { email: "alice@example.com" },
});
```

MongoDB transactions used by Prisma require a replica set. MongoDB Atlas
provides one; for local development, configure a single-node replica set.

To synchronize schema changes with a database, review the effects first and
then run `npx prisma db push`. This project does not automatically apply
database changes during install or build.
