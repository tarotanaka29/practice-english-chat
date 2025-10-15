import { signup } from './actions'

export default function SignupPage() {
  return (
    <form action={signup}>
      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" required />
      <label htmlFor="password">Password</label>
      <input id="password" name="password" type="password" required />
      <button>Sign up</button>
    </form>
  )
}
