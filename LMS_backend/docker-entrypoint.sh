#!/bin/sh
set -e

echo "🔄 Running database migrations..."

# Generate Prisma Client (in case schema changed)
npx prisma generate

# Run migrations
npx prisma migrate deploy

echo "✅ Database migrations completed!"

# Execute the main command (passed as arguments)
exec "$@"
