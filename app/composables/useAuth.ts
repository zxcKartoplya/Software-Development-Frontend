export const useAuth = () => {
  const token = useState<string | null>('auth-token', () => null)

  return {
    token,
  }
}
