# Authentication Flash Fix

## Problem

The login/register buttons were briefly displayed before user information loaded because authentication was only handled on the client side using React Query. This caused a flash of incorrect UI state.

## Solution

Implemented server-side authentication to fetch user data on the server and pass it to client components, preventing the authentication flash.

## Changes Made

### 1. Server-Side Authentication Utility (`lib/auth-server.ts`)

- Created `getServerUser()` function to fetch user data on the server
- Created `isServerAdmin()` function to check admin status on the server
- Uses Next.js `cookies()` API to read authentication tokens
- Verifies tokens using JWT and fetches user data from MongoDB

### 2. Server Components

- **HeaderServer** (`components/header/HeaderServer.tsx`): Server component that fetches user data and passes it to HeaderClient
- **BottomNavServer** (`components/BottomNavServer.tsx`): Server component that fetches user data and passes it to BottomNav

### 3. Updated Client Components

- **HeaderClient**: Now accepts `initialUser` and `initialIsAdmin` props
- **BottomNav**: Now accepts `initialUser` and `initialIsAdmin` props
- Both components use server data initially, then switch to client context data when available

### 4. Layout Updates

- Updated `app/[locale]/layout.tsx` to use `HeaderServer` and `BottomNavServer`
- Updated `components/header/Header.tsx` to use `HeaderServer`

### 5. Model Fix

- Fixed User model role enum to match interface (`"superUser"` → `"superadmin"`)

## How It Works

1. **Server-Side**: When the page loads, server components fetch user data using the authentication token from cookies
2. **Initial Render**: Client components receive the server-fetched user data as props
3. **Hydration**: React Query takes over and manages the authentication state
4. **Seamless Transition**: No flash occurs because the initial state matches the server state

## Benefits

- ✅ No more authentication flash
- ✅ Better user experience
- ✅ SEO-friendly (server-rendered authentication state)
- ✅ Maintains client-side reactivity for login/logout actions

## Testing

Visit `/test-auth` to see the server-side authentication in action.

## Files Modified

- `lib/auth-server.ts` (new)
- `components/header/HeaderServer.tsx` (new)
- `components/BottomNavServer.tsx` (new)
- `components/header/HeaderClient.tsx`
- `components/BottomNav.tsx`
- `components/header/Header.tsx`
- `app/[locale]/layout.tsx`
- `models/User.ts`
- `app/[locale]/test-auth/page.tsx` (new)

## Notes

- The server-side authentication only affects the initial page load
- Login/logout actions still work through the client-side React Query mutations
- The solution maintains backward compatibility with existing authentication flows
