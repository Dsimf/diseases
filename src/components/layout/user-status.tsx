"use client"
import { useAuth } from "@/hooks/use-auth"
import { getRoleDisplayName } from "@/lib/auth-utils"
import { Skeleton } from "../ui/skeleton"

export function UserStatus() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="mb-6 p-3 glass-effect rounded-lg">
        <div className="flex items-center space-x-2">
          <Skeleton className="w-2 h-2 rounded-full" />
          <Skeleton className="h-4 w-24" />
        </div>
        <Skeleton className="h-3 w-16 mt-2" />
      </div>
    )
  }

  return (
    <div className="mb-6 p-3 glass-effect rounded-lg">
      <div className="flex items-center space-x-2">
        <div className={`w-2 h-2 rounded-full ${user?.isLoggedIn ? 'bg-green-500' : 'bg-red-500'}`} />
        <span className="text-white text-sm font-medium truncate">{user?.isLoggedIn ? user.name : "Not Logged In"}</span>
      </div>
      <div className="text-xs text-muted-foreground mt-1">{getRoleDisplayName(user?.role ?? 'guest')}</div>
    </div>
  )
}
