# React Query Implementation

This application now uses **TanStack Query (React Query)** for efficient data fetching, caching, and synchronization with the server state.

## Features Implemented

### ✅ Data Fetching
- **Automatic caching**: Users data is cached for 5 minutes
- **Background refetching**: Data stays fresh automatically
- **Stale-while-revalidate**: Shows cached data immediately while fetching fresh data
- **Error handling**: Graceful error states with retry capabilities

### ✅ Mutations
- **Create User**: Optimistic updates and automatic cache invalidation
- **Update User**: Real-time UI updates after successful mutations
- **Delete User**: Instant UI feedback with rollback on errors
- **Loading States**: Visual feedback during API operations

### ✅ Developer Experience
- **React Query Devtools**: Debug panel for monitoring queries and cache
- **TypeScript Integration**: Full type safety for API operations
- **Centralized Query Keys**: Consistent cache key management

## Query Hooks

### `useUsers()`
Fetches all users with automatic caching and background updates.

```tsx
const { data: users, isLoading, error, refetch } = useUsers();
```

### `useCreateUser()`
Creates a new user with optimistic updates.

```tsx
const createUserMutation = useCreateUser();
await createUserMutation.mutateAsync(newUser);
```

### `useUpdateUser()`
Updates an existing user with cache invalidation.

```tsx
const updateUserMutation = useUpdateUser();
await updateUserMutation.mutateAsync(updatedUser);
```

### `useDeleteUser()`
Deletes a user with automatic cache cleanup.

```tsx
const deleteUserMutation = useDeleteUser();
await deleteUserMutation.mutateAsync(userId);
```

## Benefits

1. **Performance**: Intelligent caching reduces unnecessary API calls
2. **User Experience**: Instant UI updates and loading states
3. **Data Consistency**: Automatic synchronization between components
4. **Error Handling**: Built-in retry logic and error boundaries
5. **Developer Tools**: Rich debugging capabilities

## Configuration

Query client is configured with:
- 5-minute stale time for cached data
- Disabled window focus refetching
- Automatic error handling and retries

## Usage Example

```tsx
function UsersList() {
  const { data: users, isLoading } = useUsers();
  const createUser = useCreateUser();

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      {users?.map(user => (
        <div key={user.id}>{user.name}</div>
      ))}
      <button 
        onClick={() => createUser.mutate({ name: 'New User', email: 'test@example.com' })}
        disabled={createUser.isPending}
      >
        {createUser.isPending ? 'Creating...' : 'Add User'}
      </button>
    </div>
  );
}
```

## Debugging

Open React Query Devtools in the browser to monitor:
- Query states and cache contents
- Network requests and responses
- Performance metrics
- Cache invalidations

The devtools button appears in the bottom-left corner in development mode.