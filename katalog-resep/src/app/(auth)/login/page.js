import FormAuth from "../../../components/auth/FormAuth.js";

export const metadata = { title: "Login" };

export default function LoginPage() {
  return <FormAuth mode="login" />;
}
