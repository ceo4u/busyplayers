export const IS_PRODUCTION = process.env.NODE_ENV === 'production';

export const JWT_SECRET =
  process.env.JWT_SECRET ||
  (IS_PRODUCTION
    ? (() => {
        throw new Error('JWT_SECRET environment variable is required in production');
      })()
    : 'busyplayers_dev_jwt_secret_change_in_prod');

export const COOKIE_NAME = 'bp_session';
export const VALID_ROLES = new Set(['athlete', 'coach', 'academy']);
