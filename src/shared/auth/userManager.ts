import { UserManager } from 'oidc-client-ts'

const appUrl = `${window.location.origin}/`

function requiredSetting(name: 'VITE_AUTH_AUTHORITY' | 'VITE_AUTH_CLIENT_ID') {
  const value = import.meta.env[name]
  if (!value) throw new Error(`Missing ${name}: set it in .env.<mode> or the build environment`)
  return value
}

export const userManager = new UserManager({
  authority: requiredSetting('VITE_AUTH_AUTHORITY'),
  client_id: requiredSetting('VITE_AUTH_CLIENT_ID'),
  redirect_uri: appUrl,
  post_logout_redirect_uri: appUrl,
  scope: 'openid profile email',
})
