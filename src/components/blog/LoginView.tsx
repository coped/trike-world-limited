"use client";

import { useActionState } from "react";
import { login } from "@/app/(blog)/actions";
import type { FlashMessage } from "@/lib/blog/session";
import Breadcrumb from "./Breadcrumb";
import Flash from "./Flash";

export default function LoginView({ flash }: { flash: FlashMessage[] }) {
  const [state, formAction] = useActionState(login, {});

  return (
    <>
      <Flash messages={state.warning ? [["warning", state.warning]] : flash} fromCookie={flash.length > 0} />
      <Breadcrumb current="Log In" />
      <div className="container columns center">
        <div className="column is-8">
          <h1 className="subtitle is-size-1 has-text-centered">Log In</h1>
          <form action={formAction}>
            <div className="field">
              <label className="label" htmlFor="login_email">
                Email
              </label>
              <div className="control">
                <input
                  className="input"
                  type="email"
                  id="login_email"
                  name="email"
                  autoComplete="email"
                  defaultValue={state.email}
                />
              </div>
            </div>

            <div className="field">
              <label className="label" htmlFor="login_password">
                Password
              </label>
              <div className="control">
                <input
                  className="input"
                  type="password"
                  id="login_password"
                  name="password"
                  autoComplete="current-password"
                />
              </div>
            </div>

            <div className="field">
              <label className="checkbox">
                <input type="checkbox" name="remember" value="1" /> Remember me
              </label>
            </div>

            <div className="field">
              <div className="control">
                <input type="submit" value="submit" className="button is-link" />
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
