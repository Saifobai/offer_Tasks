import { redirect } from "@remix-run/node";
import type { ActionFunctionArgs } from "@remix-run/node";
import { Form } from "@remix-run/react";
import { account } from "~/lib/server";
import { useActionData } from "@remix-run/react";

// app/routes/signup.tsx

export async function action({ request }: ActionFunctionArgs) {
  const form = await request.formData();
  const email = form.get("email") as string;
  const password = form.get("password") as string;

  if (!email || !password) {
    return { error: "Missing fields" };
  }

  try {
    await account.create("unique()", email, password);
    await account.createEmailPasswordSession(email, password);

    // ✅ Change this from "/home" to "/"
    return redirect("/"); 
  } catch (error: any) {
    return { error: error.message };
  }
}



export default function Signup() {
  const actionData = useActionData<any>(); // This gets the { error: "..." } from your action

  return (
    <div style={{ padding: 40 }}>
      <h1>Sign Up</h1>
      
      {/* Show the error message if it exists */}
      {actionData?.error && (
        <p style={{ color: "red", fontWeight: "bold" }}>{actionData.error}</p>
      )}

      <Form method="post">
        <input name="email" type="email" required placeholder="Email" />
        <br />
        <input name="password" type="password" minLength={6} required placeholder="Password" />
        <br />
        <button type="submit">Create Account</button>
      </Form>
    </div>
  );
}