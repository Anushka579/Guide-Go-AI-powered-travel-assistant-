import Link from "next/link"

export default function AuthCodeError() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <h1 className="text-2xl font-bold text-red-600">Authentication Error</h1>
      <p className="mt-2 text-gray-600">There was a problem authenticating your account.</p>
      <Link href="/auth/login" className="mt-4 text-blue-600 hover:underline">
        Return to Login
      </Link>
    </div>
  )
}
