"use client";

import { useActionState } from "react";
import type { UserFormState } from "@/app/(blog)/actions";
import type { FlashMessage } from "@/lib/blog/session";
import Breadcrumb from "./Breadcrumb";
import Flash from "./Flash";
import PostsNavbar from "./PostsNavbar";

export default function UserSettingsView({
  flash,
  user,
  welcome,
  action,
}: {
  flash: FlashMessage[];
  user: { id: number; name: string; roadName: string };
  welcome: string;
  /** `updateUser` bound to this user's id. */
  action: (prev: UserFormState, formData: FormData) => Promise<UserFormState>;
}) {
  const [state, formAction] = useActionState(action, {
    name: user.name,
    roadName: user.roadName,
  });
  const errors = state.errors ?? [];

  return (
    <>
      <Flash messages={errors.length > 0 ? [] : flash} fromCookie={flash.length > 0} />
      <PostsNavbar userId={user.id} welcome={welcome} />
      <Breadcrumb current="Account Settings" />
      <h1 className="subtitle is-size-1 has-text-centered">Account Settings</h1>
      <div className="container columms center level">
        <div className="column is-8">
          {errors.length > 0 && (
            <div id="error-messages" className="container center">
              <div className="notification is-danger" role="alert">
                <h2 className="is-size-4 center">
                  <strong>
                    {errors.length} {errors.length === 1 ? "error" : "errors"} occurred:
                  </strong>
                </h2>
                <ul>
                  {errors.map((error) => (
                    <li key={error}>{error}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
          <form action={formAction}>
            <div className="field">
              <label className="label" htmlFor="user_name">
                Name
              </label>
              <div className="control">
                <input className="input" type="text" id="user_name" name="name" defaultValue={state.name} />
              </div>
            </div>

            <div className="field">
              <label className="label" htmlFor="user_road_name">
                Road name
              </label>
              <div className="control">
                <input
                  className="input"
                  type="text"
                  id="user_road_name"
                  name="roadName"
                  defaultValue={state.roadName}
                />
              </div>
            </div>

            <input type="submit" value="submit" className="button is-link" />
          </form>
        </div>
      </div>
    </>
  );
}
